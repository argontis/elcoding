<?php

use App\Models\Mitra;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('mitras')) {
            return;
        }

        foreach (Mitra::LEGACY_PARTNER_MAP as $legacyPath => $partner) {
            DB::table('mitras')
                ->where('logo_path', $legacyPath)
                ->update([
                    'name' => $partner['name'],
                    'logo_path' => $partner['logo_path'],
                ]);
        }

        $keepIds = DB::table('mitras')
            ->selectRaw('MIN(id) as keep_id')
            ->groupBy('logo_path')
            ->pluck('keep_id')
            ->all();

        if (!empty($keepIds)) {
            DB::table('mitras')->whereNotIn('id', $keepIds)->delete();
        }
    }

    public function down(): void
    {
        //
    }
};
