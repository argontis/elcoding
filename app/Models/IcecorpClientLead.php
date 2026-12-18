<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class IcecorpClientLead extends Model
{
    use HasFactory;

    protected $table = 'icecorp_client_leads';

    public const STATUS_LABELS = [
        'new' => 'Baru',
        'contacted' => 'Sudah Dihubungi',
        'qualified' => 'Potensial',
        'converted' => 'Closing / Klien',
        'archived' => 'Arsip',
    ];

    protected $fillable = [
        'reference_code',
        'source_form',
        'language',
        'full_name',
        'email',
        'whatsapp',
        'city_domicile',
        'role_position',
        'company_name',
        'business_type',
        'industry_sector',
        'website_or_social',
        'interested_services',
        'preferred_package',
        'estimated_budget',
        'target_timeline',
        'needs_summary',
        'preferred_contact_method',
        'referral_source',
        'consent_contact',
        'extra_payload',
        'status',
        'admin_notes',
        'ip_address',
        'user_agent',
    ];

    protected $casts = [
        'interested_services' => 'array',
        'extra_payload' => 'array',
        'consent_contact' => 'boolean',
    ];

    /**
     * Generate a unique reference code like ICE-20261218-AB12.
     */
    public static function generateReferenceCode(): string
    {
        $prefix = 'ICE-' . now()->format('Ymd') . '-';

        do {
            $code = $prefix . Str::upper(Str::random(4));
        } while (self::where('reference_code', $code)->exists());

        return $code;
    }

    /**
     * Normalize Indonesian/international WhatsApp number into a wa.me URL.
     */
    public function getWhatsappLinkAttribute(): string
    {
        $digits = preg_replace('/\D+/', '', (string) $this->whatsapp);
        if ($digits === '') {
            return '';
        }

        if (str_starts_with($digits, '0')) {
            $digits = '62' . substr($digits, 1);
        }

        return 'https://wa.me/' . $digits;
    }

    public function getStatusLabelAttribute(): string
    {
        return self::STATUS_LABELS[$this->status] ?? ucfirst((string) $this->status);
    }
}
