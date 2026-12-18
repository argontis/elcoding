<?php

namespace App\Http\Controllers;

use App\Models\IcecorpClientLead;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class IcecorpLeadController extends Controller
{
    /**
     * Store prospective client biodata from public/icecorp forms into the database.
     */
    public function store(Request $request): JsonResponse
    {
        // Honeypot check: silently succeed without writing spam rows to database
        if ($request->filled('website_url_hp')) {
            return response()->json([
                'ok' => true,
                'reference_code' => IcecorpClientLead::generateReferenceCode(),
                'submitted_at' => now()->toIso8601String(),
                'message' => 'Data biodata berhasil diterima.',
            ], 201);
        }

        $sourceForm = $request->input('source_form', 'client_biodata_form');
        if (!in_array($sourceForm, ['client_biodata_form', 'index_onboarding'], true)) {
            $sourceForm = 'client_biodata_form';
        }

        $isFullForm = $sourceForm === 'client_biodata_form';

        $rules = [
            'language' => 'nullable|in:id,en',
            'whatsapp' => 'required|string|min:8|max:40',
            'needs_summary' => 'required|string|min:5|max:4000',
            'company_name' => $sourceForm === 'index_onboarding' ? 'required|string|max:180' : 'nullable|string|max:180',
            'full_name' => $isFullForm ? 'required|string|min:2|max:150' : 'nullable|string|max:150',
            'email' => $isFullForm ? 'required|email|max:150' : 'nullable|email|max:150',
            'city_domicile' => $isFullForm ? 'required|string|min:2|max:120' : 'nullable|string|max:120',
            'business_type' => $isFullForm ? 'required|string|max:80' : 'nullable|string|max:80',
            'interested_services' => $isFullForm ? 'required|array|min:1|max:15' : 'nullable|array|max:15',
            'interested_services.*' => 'string|max:120',
            'role_position' => 'nullable|string|max:100',
            'industry_sector' => 'nullable|string|max:120',
            'website_or_social' => 'nullable|string|max:255',
            'preferred_package' => 'nullable|string|max:80',
            'estimated_budget' => 'nullable|string|max:80',
            'target_timeline' => 'nullable|string|max:80',
            'preferred_contact_method' => 'nullable|string|max:60',
            'referral_source' => 'nullable|string|max:100',
            'consent_contact' => $isFullForm ? 'accepted' : 'nullable|boolean',
            'extra_payload' => 'nullable|array',
        ];

        $validator = Validator::make($request->all(), $rules);

        if ($validator->fails()) {
            return response()->json([
                'ok' => false,
                'message' => 'Mohon periksa kembali data yang Anda isi.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $validated = $validator->validated();

        $fullName = trim((string) ($validated['full_name'] ?? ''));
        if ($fullName === '' && !empty($validated['company_name'])) {
            $fullName = trim((string) $validated['company_name']);
        }

        $lead = IcecorpClientLead::create([
            'reference_code' => IcecorpClientLead::generateReferenceCode(),
            'source_form' => $sourceForm,
            'language' => $validated['language'] ?? 'id',
            'full_name' => $fullName,
            'email' => $validated['email'] ?? null,
            'whatsapp' => trim((string) $validated['whatsapp']),
            'city_domicile' => $validated['city_domicile'] ?? null,
            'role_position' => $validated['role_position'] ?? null,
            'company_name' => $validated['company_name'] ?? null,
            'business_type' => $validated['business_type'] ?? null,
            'industry_sector' => $validated['industry_sector'] ?? null,
            'website_or_social' => $validated['website_or_social'] ?? null,
            'interested_services' => $validated['interested_services'] ?? null,
            'preferred_package' => $validated['preferred_package'] ?? null,
            'estimated_budget' => $validated['estimated_budget'] ?? null,
            'target_timeline' => $validated['target_timeline'] ?? null,
            'needs_summary' => trim((string) $validated['needs_summary']),
            'preferred_contact_method' => $validated['preferred_contact_method'] ?? null,
            'referral_source' => $validated['referral_source'] ?? null,
            'consent_contact' => (bool) ($validated['consent_contact'] ?? true),
            'extra_payload' => $validated['extra_payload'] ?? null,
            'status' => 'new',
            'ip_address' => $request->ip(),
            'user_agent' => substr((string) $request->userAgent(), 0, 500),
        ]);

        return response()->json([
            'ok' => true,
            'id' => $lead->id,
            'reference_code' => $lead->reference_code,
            'submitted_at' => $lead->created_at?->toIso8601String() ?? now()->toIso8601String(),
            'message' => 'Biodata Anda berhasil tersimpan di sistem ICE.CORP.',
        ], 201);
    }
}
