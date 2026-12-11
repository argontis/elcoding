<?php

namespace App\Http\Controllers;

use App\Models\SeminarCategory;
use App\Models\SeminarProfile;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class SeminarRegisterController extends Controller
{
    public function showRegistrationForm()
    {
        $user = Auth::user();
        $categories = SeminarCategory::active()->orderBy('name')->get();
        $profile = $user ? SeminarProfile::where('user_id', $user->id)->first() : null;
        $selectedCategoryId = request()->query('seminar_category_id', old('seminar_category_id'));
        $selectedCategory = $selectedCategoryId && $selectedCategoryId !== 'other'
            ? $categories->firstWhere('id', (int) $selectedCategoryId)
            : null;
        $whatsappNumber = Setting::getValue('contact_whatsapp_chat', '6281476652656');

        return view('auth.register-seminar', compact('categories', 'user', 'profile', 'selectedCategory', 'whatsappNumber'));
    }

    public function register(Request $request)
    {
        $user = Auth::user();
        $hasActiveCategories = SeminarCategory::active()->exists();
        $isCustom = ! $hasActiveCategories || $request->input('seminar_category_id') === 'other';

        $selectedCategoryModel = (! $isCustom && $request->filled('seminar_category_id'))
            ? SeminarCategory::active()->find($request->input('seminar_category_id'))
            : null;
        $isPaidEvent = $selectedCategoryModel && (int) ($selectedCategoryModel->price ?? 0) > 0;

        $rules = [
            'payment_proof' => ($isPaidEvent ? 'required' : 'nullable') . '|file|mimes:jpg,jpeg,png,pdf|max:5120',
            'phone_number' => 'required|string|max:30',
            'institution' => 'required|string|max:255',
            'occupation' => 'required|string|max:100',
            'city' => 'required|string|max:100',
            'notes' => 'nullable|string|max:1000',
        ];

        if ($isCustom) {
            $rules['custom_category_name'] = 'required|string|max:255';
            $rules['seminar_category_id'] = 'nullable|string';
        } else {
            $rules['seminar_category_id'] = [
                'required',
                Rule::exists('seminar_categories', 'id')->where('is_active', true),
            ];
            $rules['custom_category_name'] = 'nullable|string|max:255';
        }

        if (! $user) {
            $rules += [
                'name' => 'required|string|max:255',
                'email' => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:users,email'],
                'password' => 'required|string|min:8|confirmed',
            ];
        }

        $request->validate($rules, [
            'custom_category_name.required' => 'Mohon tuliskan nama kategori seminar atau event yang Anda ikuti.',
            'seminar_category_id.required' => 'Mohon pilih kategori seminar / event terlebih dahulu.',
            'payment_proof.required' => 'Event ini berbayar. Mohon unggah bukti pembayaran untuk melanjutkan pendaftaran.',
            'email.unique' => 'Email ini sudah terdaftar. Silakan login terlebih dahulu sebelum mendaftar.',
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
            $user = DB::transaction(function () use ($request, $user, $isCustom, $proofPath, $previousProofPath) {
                $user ??= User::create([
                    'name' => $request->name,
                    'email' => $request->email,
                    'password' => Hash::make($request->password),
                    'role' => 'seminar_participant',
                ]);

                $categoryId = SeminarCategory::resolveOrCreateFromInput(
                    $isCustom ? 'other' : $request->input('seminar_category_id'),
                    $request->input('custom_category_name')
                );

                if (in_array($user->role, ['user', 'pending_role', 'seminar_participant', null, ''], true)) {
                    $user->update(['role' => 'seminar_participant']);
                }

                SeminarProfile::updateOrCreate(
                    ['user_id' => $user->id],
                    [
                        'seminar_category_id' => $categoryId,
                        'phone_number' => $request->phone_number,
                        'institution' => $request->institution,
                        'occupation' => $request->occupation,
                        'city' => $request->city,
                        'notes' => $request->notes,
                        'payment_proof_path' => $proofPath ?? $previousProofPath,
                    ]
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

        return redirect()->route('seminar.dashboard')->with('success', 'Pendaftaran berhasil! Data Anda telah tercatat.');
    }

    public function showPaymentProof(Request $request, $id)
    {
        $profile = SeminarProfile::findOrFail($id);
        abort_unless($profile->payment_proof_path, 404);

        if ($request->boolean('inline')) {
            return Storage::disk('local')->response($profile->payment_proof_path);
        }

        return Storage::disk('local')->download($profile->payment_proof_path);
    }
}
