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
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'event_date' => 'date',
        ];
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
            if (!$existing->is_active) {
                $existing->update(['is_active' => true]);
            }
            return $existing->id;
        }

        $baseSlug = Str::slug($trimmed) ?: 'seminar';
        $slug = $baseSlug;
        $counter = 2;
        while (static::where('slug', $slug)->exists()) {
            $slug = $baseSlug . '-' . $counter++;
        }

        $created = static::create([
            'name' => $trimmed,
            'slug' => $slug,
            'description' => 'Ditambahkan oleh peserta saat pendaftaran',
            'badge_color' => 'amber',
            'is_active' => true,
        ]);

        return $created->id;
    }
}
