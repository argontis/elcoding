<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('seminar_categories', function (Blueprint $table) {
            $table->string('event_type', 60)->default('Seminar');
            $table->string('format', 40)->default('Online');
            $table->string('banner_path')->nullable();
            $table->longText('full_description')->nullable();
            $table->string('event_time', 100)->nullable();
            $table->unsignedBigInteger('price')->default(0);
            $table->unsignedBigInteger('original_price')->nullable();
            $table->unsignedInteger('quota')->nullable();
            $table->date('registration_deadline')->nullable();
            $table->string('speaker_name')->nullable();
            $table->string('speaker_title')->nullable();
            $table->string('speaker_photo_path')->nullable();
            $table->json('highlights')->nullable();
            $table->text('payment_info')->nullable();
            $table->string('instagram_url', 500)->nullable();
            $table->string('whatsapp_contact', 30)->nullable();
            $table->text('whatsapp_message')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('seminar_categories', function (Blueprint $table) {
            $table->dropColumn([
                'event_type',
                'format',
                'banner_path',
                'full_description',
                'event_time',
                'price',
                'original_price',
                'quota',
                'registration_deadline',
                'speaker_name',
                'speaker_title',
                'speaker_photo_path',
                'highlights',
                'payment_info',
                'instagram_url',
                'whatsapp_contact',
                'whatsapp_message',
            ]);
        });
    }
};
