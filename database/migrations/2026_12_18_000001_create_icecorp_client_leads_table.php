<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('icecorp_client_leads', function (Blueprint $table) {
            $table->id();
            $table->string('reference_code', 32)->unique();
            $table->string('source_form', 40)->default('client_biodata_form')->index();
            $table->string('language', 5)->default('id');

            // Bagian 1: Biodata Calon Klien
            $table->string('full_name', 150);
            $table->string('email', 150)->nullable()->index();
            $table->string('whatsapp', 40)->index();
            $table->string('city_domicile', 120)->nullable();
            $table->string('role_position', 100)->nullable();

            // Bagian 2: Profil Usaha / Instansi
            $table->string('company_name', 180)->nullable();
            $table->string('business_type', 80)->nullable();
            $table->string('industry_sector', 120)->nullable();
            $table->string('website_or_social', 255)->nullable();

            // Bagian 3: Minat Layanan & Kebutuhan
            $table->json('interested_services')->nullable();
            $table->string('preferred_package', 80)->nullable();
            $table->string('estimated_budget', 80)->nullable();
            $table->string('target_timeline', 80)->nullable();
            $table->text('needs_summary');

            // Bagian 4: Preferensi Follow-Up & Persetujuan
            $table->string('preferred_contact_method', 60)->nullable();
            $table->string('referral_source', 100)->nullable();
            $table->boolean('consent_contact')->default(true);

            // Extra payload (mis. onboarding index.html) & metadata admin
            $table->json('extra_payload')->nullable();
            $table->string('status', 30)->default('new')->index();
            $table->text('admin_notes')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('icecorp_client_leads');
    }
};
