<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class SeminarCategory extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'description',
        'event_date',
        'location',
        'badge_color',
        'is_active',
        'is_public',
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
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'is_public' => 'boolean',
            'event_date' => 'date',
            'price' => 'integer',
            'original_price' => 'integer',
            'quota' => 'integer',
            'registration_deadline' => 'date',
            'highlights' => 'array',
        ];
    }

    public function getBannerUrlAttribute(): ?string
    {
        return $this->resolveMediaUrl($this->banner_path);
    }

    public function getSpeakerPhotoUrlAttribute(): ?string
    {
        return $this->resolveMediaUrl($this->speaker_photo_path);
    }

    public function getFormattedPriceAttribute(): string
    {
        $price = (int) ($this->price ?? 0);
        if ($price <= 0) {
            return 'Gratis';
        }

        return 'Rp ' . number_format($price, 0, ',', '.');
    }

    public function getFormattedOriginalPriceAttribute(): ?string
    {
        $original = (int) ($this->original_price ?? 0);
        $price = (int) ($this->price ?? 0);
        if ($original > 0 && $original > $price) {
            return 'Rp ' . number_format($original, 0, ',', '.');
        }

        return null;
    }

    public function getWhatsappLinkAttribute(): string
    {
        $raw = trim((string) ($this->whatsapp_contact ?: Setting::getValue('contact_whatsapp_chat', '6281476652656')));
        $digits = preg_replace('/\D+/', '', $raw);
        if ($digits === '') {
            $digits = '6281476652656';
        } elseif (str_starts_with($digits, '0')) {
            $digits = '62' . substr($digits, 1);
        } elseif (str_starts_with($digits, '8')) {
            $digits = '62' . $digits;
        }

        $msg = trim((string) ($this->whatsapp_message ?? ''));
        if ($msg === '') {
            $msg = 'Halo Admin Elcoding, saya ingin konsultasi & informasi pembayaran untuk event "' . $this->name . '"';
            $extras = [];
            if ($this->event_date) {
                $extras[] = 'Tanggal: ' . $this->event_date->format('d M Y');
            }
            $extras[] = 'Biaya: ' . $this->formatted_price;
            $msg .= ' (' . implode(', ', $extras) . ').';
        }

        return 'https://wa.me/' . $digits . '?text=' . urlencode($msg);
    }

    private function resolveMediaUrl(?string $path): ?string
    {
        $trimmed = trim((string) $path);
        if ($trimmed === '') {
            return null;
        }

        if (str_starts_with($trimmed, 'http://') || str_starts_with($trimmed, 'https://')) {
            return $trimmed;
        }

        $rel = ltrim(str_replace('\\', '/', $trimmed), '/');
        if (str_starts_with($rel, 'storage/')) {
            $rel = substr($rel, strlen('storage/'));
        }

        if (file_exists(public_path('storage/' . $rel))) {
            return asset('storage/' . $rel);
        }

        return route('seminar.media', ['path' => $rel]);
    }

    public function profiles()
    {
        return $this->hasMany(SeminarProfile::class, 'seminar_category_id');
    }

    public function promos()
    {
        return $this->hasMany(SeminarPromo::class, 'seminar_category_id');
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    /**
     * Resolve an existing category ID or look up / create one from a participant-entered name.
     */
    public static function resolveOrCreateFromInput(?string $categorySelection, ?string $customName): ?int
    {
        if ($categorySelection && $categorySelection !== 'other') {
            return (int) $categorySelection;
        }

        $trimmed = trim((string) $customName);
        if ($trimmed === '') {
            return null;
        }

        $existing = static::whereRaw('LOWER(name) = ?', [mb_strtolower($trimmed)])->first();
        if ($existing) {
            if (! $existing->is_active) {
                $existing->update(['is_active' => true]);
            }

            return $existing->id;
        }

        $baseSlug = Str::slug($trimmed) ?: 'seminar';
        $slug = $baseSlug;
        $counter = 2;
        while (static::where('slug', $slug)->exists()) {
            $slug = $baseSlug.'-'.$counter++;
        }

        $created = static::create([
            'name' => $trimmed,
            'slug' => $slug,
            'description' => 'Ditambahkan oleh peserta saat pendaftaran',
            'badge_color' => 'amber',
            'is_active' => true,
            'is_public' => false,
        ]);

        return $created->id;
    }
}
