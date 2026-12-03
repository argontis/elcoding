<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('portofolios') && !Schema::hasColumn('portofolios', 'url')) {
            Schema::table('portofolios', function (Blueprint $table) {
                $table->string('url')->nullable()->after('client');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('portofolios') && Schema::hasColumn('portofolios', 'url')) {
            Schema::table('portofolios', function (Blueprint $table) {
                $table->dropColumn('url');
            });
        }
    }
};
