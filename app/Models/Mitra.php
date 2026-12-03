<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Mitra extends Model
{
    protected $guarded = [];

    /**
     * Canonical mapping from legacy placeholder logo paths to real partner names and HD logos.
     */
    public const LEGACY_PARTNER_MAP = [
        'gambar/mitra/Partner_Logo_1__1_.svg' => [
            'name' => 'Sulthan Aesthetic',
            'logo_path' => 'gambar/mitra/sulthan-aesthetic.jpg',
        ],
        'gambar/mitra/Partner_Logo_1__2_.svg' => [
            'name' => 'Kemenkes',
            'logo_path' => 'gambar/mitra/kemenkes.png',
        ],
        'gambar/mitra/Partner_Logo_1.svg' => [
            'name' => 'Pemerintahan Kabupaten Tegal',
            'logo_path' => 'gambar/mitra/pemkab-tegal-logo.png',
        ],
        'gambar/mitra/Partner_Logo_2__1_.svg' => [
            'name' => 'Indonesian Creative Exchange',
            'logo_path' => 'gambar/mitra/indonesian-creative-exchange.png',
        ],
        'gambar/mitra/Partner_Logo_2.svg' => [
            'name' => 'IPB Bogor',
            'logo_path' => 'gambar/mitra/ipb-bogor.svg',
        ],
        'gambar/mitra/Partner_Logo_3__1_.svg' => [
            'name' => '1Langkah',
            'logo_path' => 'gambar/mitra/1langkah.png',
        ],
        'gambar/mitra/Partner_Logo_3.png' => [
            'name' => 'Dawoon Tea Pemalang',
            'logo_path' => 'gambar/mitra/dawoon-tea-pemalang.webp',
        ],
        'gambar/mitra/Partner_Logo_3.svg' => [
            'name' => 'Azzahra Computer',
            'logo_path' => 'gambar/mitra/azzahra-computer.png',
        ],
        'gambar/mitra/Partner_Logo_4__1_.svg' => [
            'name' => 'International Creative Exchange',
            'logo_path' => 'gambar/mitra/international-creative-exchange.png',
        ],
        'gambar/mitra/Partner_Logo_4__2_.svg' => [
            'name' => 'Elrhea Clinic',
            'logo_path' => 'gambar/mitra/elrhea-clinic.png',
        ],
        'gambar/mitra/Partner_Logo_4.svg' => [
            'name' => 'Klinik Medical Tegal',
            'logo_path' => 'gambar/mitra/klinik-medical-tegal.jpg',
        ],
        'gambar/mitra/Partner_Logo_5__1_.svg' => [
            'name' => 'Indonesian Medical Association',
            'logo_path' => 'gambar/mitra/indonesian-medical-association.png',
        ],
        'gambar/mitra/Partner_Logo_5.svg' => [
            'name' => 'Pemerintahan Kabupaten Tegal',
            'logo_path' => 'gambar/mitra/pemkab-tegal.svg',
        ],
    ];

    /**
     * Fallback name mapping when only a legacy placeholder name is present.
     */
    private const LEGACY_NAME_FALLBACKS = [
        'Partner Logo 1 (1)' => 'Sulthan Aesthetic',
        'Partner Logo 1 (2)' => 'Kemenkes',
        'Partner Logo 1' => 'Pemerintahan Kabupaten Tegal',
        'Partner Logo 2 (1)' => 'Indonesian Creative Exchange',
        'Partner Logo 2' => 'IPB Bogor',
        'Partner Logo 3 (1)' => '1Langkah',
        'Partner Logo 3' => 'Dawoon Tea Pemalang',
        'Partner Logo 4 (1)' => 'International Creative Exchange',
        'Partner Logo 4 (2)' => 'Elrhea Clinic',
        'Partner Logo 4' => 'Klinik Medical Tegal',
        'Partner Logo 5 (1)' => 'Indonesian Medical Association',
        'Partner Logo 5' => 'Pemerintahan Kabupaten Tegal',
    ];

    /**
     * Resolve legacy placeholder partner names into real institution/brand names.
     */
    public function getNameAttribute(?string $value): ?string
    {
        $trimmed = $value !== null ? trim($value) : '';
        $isPlaceholder = $trimmed === '' || (bool) preg_match('/^partner[_\s]+logo\b/i', $trimmed);

        if (!$isPlaceholder) {
            return $value;
        }

        $rawLogoPath = ltrim((string) ($this->attributes['logo_path'] ?? ''), '/');
        if ($rawLogoPath !== '' && isset(self::LEGACY_PARTNER_MAP[$rawLogoPath])) {
            return self::LEGACY_PARTNER_MAP[$rawLogoPath]['name'];
        }

        return self::LEGACY_NAME_FALLBACKS[$trimmed] ?? $value;
    }

    /**
     * Upgrade legacy Partner_Logo_* asset paths to the HD replacements when available on disk.
     */
    public function getLogoPathAttribute(?string $value): ?string
    {
        if (!$value) {
            return $value;
        }

        $normalized = ltrim($value, '/');
        if (isset(self::LEGACY_PARTNER_MAP[$normalized])) {
            $hdPath = self::LEGACY_PARTNER_MAP[$normalized]['logo_path'];
            if (file_exists(public_path($hdPath))) {
                return $hdPath;
            }
        }

        return $value;
    }
}
