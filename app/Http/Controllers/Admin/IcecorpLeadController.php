<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\IcecorpClientLead;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

class IcecorpLeadController extends Controller
{
    /**
     * Build a filtered query for index and CSV export.
     */
    private function filteredQuery(Request $request)
    {
        $query = IcecorpClientLead::query();

        if ($request->filled('search')) {
            $search = trim((string) $request->search);
            $query->where(function ($q) use ($search) {
                $q->where('reference_code', 'like', "%{$search}%")
                    ->orWhere('full_name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('whatsapp', 'like', "%{$search}%")
                    ->orWhere('company_name', 'like', "%{$search}%")
                    ->orWhere('city_domicile', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('source_form')) {
            $query->where('source_form', $request->source_form);
        }

        return $query;
    }

    public function index(Request $request)
    {
        $leads = $this->filteredQuery($request)
            ->latest()
            ->paginate(15)
            ->withQueryString();

        $summary = [
            'total' => IcecorpClientLead::count(),
            'new' => IcecorpClientLead::where('status', 'new')->count(),
            'contacted' => IcecorpClientLead::where('status', 'contacted')->count(),
            'converted' => IcecorpClientLead::where('status', 'converted')->count(),
        ];

        return view('admin.icecorp-leads.index', compact('leads', 'summary'));
    }

    public function show($id)
    {
        $lead = IcecorpClientLead::findOrFail($id);

        return view('admin.icecorp-leads.show', compact('lead'));
    }

    public function updateStatus(Request $request, $id)
    {
        $lead = IcecorpClientLead::findOrFail($id);

        $validated = $request->validate([
            'status' => 'required|string|in:new,contacted,qualified,converted,archived',
            'admin_notes' => 'nullable|string|max:3000',
        ]);

        $lead->update([
            'status' => $validated['status'],
            'admin_notes' => $validated['admin_notes'] ?? null,
        ]);

        return redirect()
            ->route('admin.icecorp-leads.show', $lead->id)
            ->with('success', 'Status dan catatan calon klien berhasil diperbarui.');
    }

    public function exportCsv(Request $request): StreamedResponse
    {
        $leads = $this->filteredQuery($request)->latest()->get();
        $filename = 'icecorp-client-leads-' . now()->format('Ymd-His') . '.csv';

        return response()->streamDownload(function () use ($leads) {
            $handle = fopen('php://output', 'w');
            // UTF-8 BOM for clean Excel opening on Windows
            fwrite($handle, "\xEF\xBB\xBF");

            fputcsv($handle, [
                'Reference Code',
                'Sumber Form',
                'Status',
                'Nama Lengkap',
                'Email',
                'WhatsApp',
                'Kota / Domisili',
                'Jabatan / Peran',
                'Perusahaan / Brand',
                'Skala / Jenis Usaha',
                'Bidang Industri',
                'Website / Sosmed',
                'Layanan Diminati',
                'Paket Pilihan',
                'Estimasi Anggaran',
                'Target Timeline',
                'Ringkasan Kebutuhan',
                'Preferensi Kontak',
                'Sumber Referensi',
                'Catatan Admin',
                'Waktu Masuk',
            ]);

            foreach ($leads as $lead) {
                fputcsv($handle, [
                    $lead->reference_code,
                    $lead->source_form,
                    $lead->status_label,
                    $lead->full_name,
                    $lead->email,
                    $lead->whatsapp,
                    $lead->city_domicile,
                    $lead->role_position,
                    $lead->company_name,
                    $lead->business_type,
                    $lead->industry_sector,
                    $lead->website_or_social,
                    is_array($lead->interested_services) ? implode('; ', $lead->interested_services) : '',
                    $lead->preferred_package,
                    $lead->estimated_budget,
                    $lead->target_timeline,
                    $lead->needs_summary,
                    $lead->preferred_contact_method,
                    $lead->referral_source,
                    $lead->admin_notes,
                    $lead->created_at?->format('Y-m-d H:i:s'),
                ]);
            }

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }

    public function destroy($id)
    {
        $lead = IcecorpClientLead::findOrFail($id);
        $lead->delete();

        return redirect()
            ->route('admin.icecorp-leads.index')
            ->with('success', 'Data biodata calon klien berhasil dihapus.');
    }
}
