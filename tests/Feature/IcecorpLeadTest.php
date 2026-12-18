<?php

namespace Tests\Feature;

use App\Models\IcecorpClientLead;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IcecorpLeadTest extends TestCase
{
    use RefreshDatabase;

    public function test_client_biodata_form_submission_is_saved_to_database_with_reference_code(): void
    {
        $payload = [
            'source_form' => 'client_biodata_form',
            'language' => 'id',
            'full_name' => 'Rizky Pratama',
            'email' => 'rizky@nusantara.co.id',
            'whatsapp' => '0812-3456-7890',
            'city_domicile' => 'Jakarta Selatan',
            'role_position' => 'Owner / Founder',
            'company_name' => 'PT Nusantara Kreasi',
            'business_type' => 'Perusahaan / Corporate',
            'industry_sector' => 'Teknologi / Digital',
            'website_or_social' => '@nusantarakreasi',
            'interested_services' => [
                'Website & Aplikasi (5 Hari Kerja)',
                'Sistem Stok Inventory / ERP',
            ],
            'preferred_package' => 'Silver',
            'estimated_budget' => 'Rp 15 – 50 Juta',
            'target_timeline' => 'Dalam 1 Bulan',
            'needs_summary' => 'Butuh website company profile dan integrasi modul stok gudang.',
            'preferred_contact_method' => 'WhatsApp Chat',
            'referral_source' => 'Google Search',
            'consent_contact' => 1,
        ];

        $response = $this->postJson(route('api.icecorp.leads.store'), $payload);

        $response->assertCreated()
            ->assertJson([
                'ok' => true,
            ])
            ->assertJsonStructure([
                'ok',
                'id',
                'reference_code',
                'submitted_at',
                'message',
            ]);

        $refCode = $response->json('reference_code');
        $this->assertMatchesRegularExpression('/^ICE-\d{8}-[A-Z0-9]{4}$/', $refCode);

        $this->assertDatabaseHas('icecorp_client_leads', [
            'reference_code' => $refCode,
            'source_form' => 'client_biodata_form',
            'full_name' => 'Rizky Pratama',
            'email' => 'rizky@nusantara.co.id',
            'whatsapp' => '0812-3456-7890',
            'city_domicile' => 'Jakarta Selatan',
            'company_name' => 'PT Nusantara Kreasi',
            'business_type' => 'Perusahaan / Corporate',
            'preferred_package' => 'Silver',
            'status' => 'new',
        ]);

        $lead = IcecorpClientLead::where('reference_code', $refCode)->firstOrFail();
        $this->assertSame([
            'Website & Aplikasi (5 Hari Kerja)',
            'Sistem Stok Inventory / ERP',
        ], $lead->interested_services);
    }

    public function test_index_onboarding_submission_stores_extra_payload_in_database(): void
    {
        $payload = [
            'source_form' => 'index_onboarding',
            'language' => 'en',
            'full_name' => 'Klinik Sehat Sentosa',
            'company_name' => 'Klinik Sehat Sentosa',
            'whatsapp' => '085718041993',
            'city_domicile' => 'Bandung',
            'industry_sector' => 'Company Profile (Compro) — Klinik',
            'website_or_social' => '@kliniksehat',
            'preferred_package' => 'Silver',
            'interested_services' => ['Website & Aplikasi (5 Hari Kerja)'],
            'needs_summary' => 'Website klinik modern dengan booking jadwal dokter.',
            'consent_contact' => 1,
            'extra_payload' => [
                'domain' => 'kliniksehat.id',
                'brand_color' => '#C5A059',
                'logo_filename' => 'logo-klinik.png',
                'products' => 'Poli Umum, Poli Gigi',
                'references' => 'https://example.com',
            ],
        ];

        $response = $this->postJson(route('api.icecorp.leads.store'), $payload);

        $response->assertCreated()->assertJson(['ok' => true]);

        $lead = IcecorpClientLead::where('source_form', 'index_onboarding')->firstOrFail();
        $this->assertSame('Klinik Sehat Sentosa', $lead->company_name);
        $this->assertSame('kliniksehat.id', $lead->extra_payload['domain']);
        $this->assertSame('#C5A059', $lead->extra_payload['brand_color']);
    }

    public function test_missing_required_fields_returns_422_json_without_creating_row(): void
    {
        $response = $this->post(route('api.icecorp.leads.store'), [
            'source_form' => 'client_biodata_form',
            'full_name' => '',
        ]);

        $response->assertStatus(422)
            ->assertJson(['ok' => false])
            ->assertJsonStructure(['errors' => ['full_name', 'email', 'whatsapp', 'city_domicile', 'business_type', 'interested_services', 'needs_summary', 'consent_contact']]);

        $this->assertDatabaseCount('icecorp_client_leads', 0);
    }

    public function test_honeypot_field_silently_succeeds_without_saving_to_database(): void
    {
        $response = $this->postJson(route('api.icecorp.leads.store'), [
            'source_form' => 'client_biodata_form',
            'website_url_hp' => 'https://spam.example.com',
            'full_name' => 'Spam Bot',
            'email' => 'bot@spam.example.com',
            'whatsapp' => '08120000000',
            'city_domicile' => 'Jakarta',
            'business_type' => 'UMKM / Startup',
            'interested_services' => ['Website & Aplikasi (5 Hari Kerja)'],
            'needs_summary' => 'Automated spam payload',
            'consent_contact' => 1,
        ]);

        $response->assertCreated()->assertJson(['ok' => true]);
        $this->assertDatabaseCount('icecorp_client_leads', 0);
    }

    public function test_guest_cannot_access_admin_icecorp_leads(): void
    {
        $this->get(route('admin.icecorp-leads.index'))
            ->assertRedirect(route('login'));
    }

    public function test_admin_can_view_update_export_and_delete_icecorp_leads(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $lead = IcecorpClientLead::create([
            'reference_code' => 'ICE-20261218-TEST',
            'source_form' => 'client_biodata_form',
            'language' => 'id',
            'full_name' => 'Dewi Lestari',
            'email' => 'dewi@example.com',
            'whatsapp' => '081299887766',
            'city_domicile' => 'Surabaya',
            'company_name' => 'Lestari Batik',
            'business_type' => 'UMKM / Startup',
            'interested_services' => ['TradeIndonesia (Katalog & Iklan B2B)'],
            'needs_summary' => 'Ingin ikut katalog ekspor TradeIndonesia.',
            'consent_contact' => true,
            'status' => 'new',
        ]);

        $this->actingAs($admin)
            ->get(route('admin.icecorp-leads.index'))
            ->assertOk()
            ->assertSee('ICE-20261218-TEST')
            ->assertSee('Dewi Lestari');

        $this->actingAs($admin)
            ->get(route('admin.icecorp-leads.show', $lead->id))
            ->assertOk()
            ->assertSee('Lestari Batik')
            ->assertSee('Ingin ikut katalog ekspor TradeIndonesia.');

        $this->actingAs($admin)
            ->put(route('admin.icecorp-leads.updateStatus', $lead->id), [
                'status' => 'qualified',
                'admin_notes' => 'Sudah dikirimkan company profile & tarif katalog.',
            ])
            ->assertRedirect(route('admin.icecorp-leads.show', $lead->id));

        $this->assertDatabaseHas('icecorp_client_leads', [
            'id' => $lead->id,
            'status' => 'qualified',
            'admin_notes' => 'Sudah dikirimkan company profile & tarif katalog.',
        ]);

        $csvResponse = $this->actingAs($admin)
            ->get(route('admin.icecorp-leads.export'));
        $csvResponse->assertOk();
        $this->assertStringContainsString('text/csv', (string) $csvResponse->headers->get('Content-Type'));
        $this->assertStringContainsString('ICE-20261218-TEST', $csvResponse->streamedContent());

        $this->actingAs($admin)
            ->delete(route('admin.icecorp-leads.destroy', $lead->id))
            ->assertRedirect(route('admin.icecorp-leads.index'));

        $this->assertDatabaseMissing('icecorp_client_leads', ['id' => $lead->id]);
    }
}
