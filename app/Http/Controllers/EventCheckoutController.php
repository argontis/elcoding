<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\EventOrder;
use App\Models\SeminarCategory;
use App\Models\SeminarProfile;
use App\Models\User;
use App\Support\PublicEventCatalog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class EventCheckoutController extends Controller
{
    /**
     * Proses pendaftaran event/webinar/workshop/bootcamp:
     * - Gratis: buat akun otomatis (atau gunakan akun yang sedang login), tanpa bukti pembayaran.
     * - Berbayar: wajib melampirkan bukti pembayaran, buat/pakai akun, dan catat order pending.
     */
    public function checkout(Request $request)
    {
        $item = PublicEventCatalog::resolveItem(
            $request->input('event_type'),
            $request->input('event_key'),
            $request->input('event_name'),
            $request->input('amount')
        );

        $isPaid = (int) $item['price'] > 0;
        /** @var User|null $user */
        $user = Auth::user();

        $rules = [
            'nama' => $user ? 'nullable|string|max:255' : 'required|string|max:255',
            'whatsapp' => 'required|string|max:30',
            'event_type' => 'nullable|string|in:webinar,workshop,bootcamp',
            'event_key' => 'nullable|string|max:100',
            'event_name' => 'nullable|string|max:255',
            'amount' => 'nullable|numeric|min:0',
            'payment_proof' => $isPaid
                ? 'required|file|mimes:jpg,jpeg,png,pdf|max:5120'
                : 'nullable|file|mimes:jpg,jpeg,png,pdf|max:5120',
        ];

        if (! $user) {
            $rules['email'] = ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:users,email'];
            $rules['password'] = 'required|string|min:8|confirmed';
        }

        $validated = $request->validate($rules, [
            'nama.required' => 'Mohon masukkan nama lengkap Anda.',
            'email.required' => 'Mohon masukkan alamat email aktif Anda.',
            'email.email' => 'Format alamat email tidak valid.',
            'email.unique' => 'Email ini sudah terdaftar. Silakan login terlebih dahulu sebelum mendaftar event ini.',
            'password.required' => 'Mohon buat password (minimal 8 karakter) agar akun peserta Anda dapat dibuat otomatis.',
            'password.min' => 'Password minimal harus terdiri dari 8 karakter.',
            'password.confirmed' => 'Konfirmasi password tidak cocok.',
            'whatsapp.required' => 'Mohon masukkan nomor WhatsApp aktif Anda.',
            'payment_proof.required' => 'Event ini berbayar. Mohon unggah bukti pembayaran (JPG, PNG, atau PDF) untuk melanjutkan pendaftaran.',
            'payment_proof.mimes' => 'Bukti pembayaran harus berformat JPG, JPEG, PNG, atau PDF.',
            'payment_proof.max' => 'Ukuran bukti pembayaran maksimal 5 MB.',
        ]);

        $proofPath = null;
        if ($request->hasFile('payment_proof')) {
            $proofPath = $request->file('payment_proof')->store('seminar/payment-proofs', 'local');
            if (! $proofPath) {
                return back()->withInput()->withErrors([
                    'payment_proof' => 'Bukti pembayaran gagal disimpan. Silakan coba unggah kembali.',
                ]);
            }
        }

        $previousProofPath = $user?->seminarProfile?->payment_proof_path;

        try {
            $user = DB::transaction(function () use ($validated, $user, $item, $isPaid, $proofPath) {
                $user ??= User::create([
                    'name' => trim((string) $validated['nama']),
                    'email' => strtolower(trim((string) $validated['email'])),
                    'password' => Hash::make($validated['password']),
                    'role' => 'seminar_participant',
                ]);

                if (in_array($user->role, ['user', 'pending_role', 'seminar_participant', null, ''], true)) {
                    $user->update(['role' => 'seminar_participant']);
                }

                $categoryId = SeminarCategory::resolveOrCreateFromInput('other', $item['title']);
                if ($categoryId) {
                    $category = SeminarCategory::find($categoryId);
                    if ($category && ! $category->is_public && (int) ($category->price ?? 0) === 0 && $isPaid) {
                        $category->update([
                            'price' => (int) $item['price'],
                            'event_type' => ucfirst($item['type']),
                        ]);
                    }
                }

                $existingProfile = SeminarProfile::where('user_id', $user->id)->first();
                $profileData = [
                    'seminar_category_id' => $categoryId,
                    'phone_number' => $validated['whatsapp'],
                ];

                if ($proofPath !== null) {
                    $profileData['payment_proof_path'] = $proofPath;
                } elseif (! $existingProfile) {
                    $profileData['payment_proof_path'] = null;
                }

                SeminarProfile::updateOrCreate(
                    ['user_id' => $user->id],
                    $profileData
                );

                $externalId = 'EVT-' . strtoupper(Str::random(8)) . '-' . time();

                EventOrder::create([
                    'external_id' => $externalId,
                    'user_name' => $user->name,
                    'user_email' => $user->email,
                    'user_phone' => $validated['whatsapp'],
                    'amount' => $item['price'],
                    'status' => $isPaid ? 'pending' : 'paid',
                    'paid_at' => $isPaid ? null : now(),
                ]);

                ActivityLog::add(
                    'Event',
                    $isPaid ? 'Pendaftaran Event Berbayar (Bukti Bayar)' : 'Pendaftaran Event Gratis',
                    $isPaid
                        ? "{$user->name} ({$user->email}) mendaftar {$item['title']} (Rp " . number_format($item['price'], 0, ',', '.') . ") dengan mengunggah bukti pembayaran."
                        : "{$user->name} ({$user->email}) mendaftar event gratis {$item['title']} dan akun peserta dibuat/terhubung otomatis.",
                    $isPaid ? 'blue' : 'emerald',
                    'fa-calendar-check'
                );

                return $user;
            });
        } catch (\Throwable $e) {
            if ($proofPath) {
                Storage::disk('local')->delete($proofPath);
            }
            throw $e;
        }

        if (! Auth::check()) {
            Auth::login($user);
            $request->session()->regenerate();
        }

        if ($previousProofPath && $proofPath && $previousProofPath !== $proofPath) {
            Storage::disk('local')->delete($previousProofPath);
        }

        $successMessage = $isPaid
            ? "Pendaftaran {$item['title']} & bukti pembayaran berhasil diunggah! Akun peserta Anda telah aktif."
            : "Pendaftaran {$item['title']} berhasil! Akun peserta Anda telah dibuat otomatis dan Anda sudah masuk ke portal.";

        if ($user->isSeminarParticipant()) {
            return redirect()->route('seminar.dashboard')->with('success', $successMessage);
        }

        return redirect('/daftar-event-berhasil')->with('registration_success', [
            'title' => $item['title'],
            'schedule' => $item['schedule'],
            'location' => $item['location'],
            'is_paid' => $isPaid,
            'price' => $item['price'],
            'account_name' => $user->name,
            'account_email' => $user->email,
        ]);
    }

    /**
     * Webhook Xendit untuk Event.
     */
    public function callback(Request $request)
    {
        $callbackToken = $request->header('x-callback-token');
        $expectedToken = config('xendit.callback_token');

        if ($expectedToken && $callbackToken !== $expectedToken) {
            return response()->json(['message' => 'Invalid callback token'], 403);
        }

        $externalId = $request->input('external_id');
        $status = $request->input('status');

        $order = EventOrder::where('external_id', $externalId)->first();

        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }

        $statusMap = [
            'PAID' => 'paid',
            'SETTLED' => 'paid',
            'EXPIRED' => 'expired',
            'FAILED' => 'failed',
        ];

        $newStatus = $statusMap[$status] ?? 'pending';

        $order->update([
            'status' => $newStatus,
            'paid_at' => in_array($status, ['PAID', 'SETTLED']) ? now() : null,
        ]);

        if (in_array($status, ['PAID', 'SETTLED'])) {
            ActivityLog::add(
                'Event',
                'Pembayaran Event Lunas',
                "Pembayaran dari {$order->user_name} untuk Event & Webinar sebesar Rp " . number_format($order->amount, 0, ',', '.') . " telah LUNAS.",
                'emerald',
                'fa-check-double'
            );
        }

        return response()->json(['message' => 'OK']);
    }

    /**
     * Halaman sukses pembayaran event.
     */
    public function paymentSuccess(Request $request)
    {
        $orderId = $request->query('order_id');
        $order = EventOrder::where('external_id', $orderId)->first();

        return view('payment-success-event', compact('order'));
    }
}
