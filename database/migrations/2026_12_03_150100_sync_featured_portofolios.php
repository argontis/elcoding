<?php

use App\Models\Portofolio;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $now = now();

        if (Schema::hasTable('kategori_portofolios')) {
            foreach (Portofolio::DEFAULT_CATEGORIES as $cat) {
                $exists = DB::table('kategori_portofolios')
                    ->whereRaw('LOWER(name) = ?', [strtolower($cat['name'])])
                    ->exists();

                if (!$exists) {
                    DB::table('kategori_portofolios')->insert([
                        'name' => $cat['name'],
                        'color' => $cat['color'],
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);
                }
            }
        }

        if (!Schema::hasTable('portofolios')) {
            return;
        }

        $removedLower = array_map('strtolower', Portofolio::REMOVED_TITLES);
        $placeholders = implode(',', array_fill(0, count($removedLower), '?'));
        DB::table('portofolios')
            ->whereRaw("LOWER(title) IN ($placeholders)", $removedLower)
            ->delete();

        foreach (Portofolio::FEATURED_PORTFOLIOS as $item) {
            $query = DB::table('portofolios');
            if ($item['title'] === 'Elrhea Clinic') {
                $query->where(function ($q) {
                    $q->whereRaw('LOWER(title) LIKE ?', ['%elrhea%'])
                        ->orWhereRaw('LOWER(title) LIKE ?', ['%elhrea%']);
                });
            } else {
                $query->whereRaw('LOWER(title) = ?', [strtolower($item['title'])]);
            }

            $existingIds = $query->orderBy('id')->pluck('id')->all();

            $payload = [
                'title' => $item['title'],
                'category' => $item['category'],
                'client' => $item['client'],
                'date' => $item['date'],
                'image_path' => $item['image_path'],
                'content' => $item['content'],
                'updated_at' => $now,
            ];

            if (Schema::hasColumn('portofolios', 'url')) {
                $payload['url'] = $item['url'];
            }

            if (!empty($existingIds)) {
                $keepId = $existingIds[0];
                DB::table('portofolios')->where('id', $keepId)->update($payload);

                if (count($existingIds) > 1) {
                    DB::table('portofolios')
                        ->whereIn('id', array_slice($existingIds, 1))
                        ->delete();
                }
            } else {
                $payload['created_at'] = $now;
                DB::table('portofolios')->insert($payload);
            }
        }
    }

    public function down(): void
    {
        //
    }
};
