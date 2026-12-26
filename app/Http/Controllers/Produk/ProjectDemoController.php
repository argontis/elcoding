<?php

namespace App\Http\Controllers\Produk;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ProjectDemoController extends Controller
{
    /**
     * Tampilkan katalog demo interaktif proyek elc.my.id.
     */
    public function index()
    {
        $demos = config('produk_demos', []);
        $categories = collect($demos)
            ->pluck('category')
            ->filter()
            ->unique()
            ->values()
            ->all();
        $waNumber = UmkmDemoController::getWhatsappNumber();

        if (function_exists('setSeoMeta')) {
            setSeoMeta(
                'Demo Proyek Interaktif',
                'Jelajahi dan coba langsung demo interaktif berbagai sistem, aplikasi web, ERP, klinik, dan platform digital yang telah dikerjakan oleh Elcoding.'
            );
        }

        return view('produk.demo-index', compact('demos', 'categories', 'waNumber'));
    }

    /**
     * Tampilkan detail proyek beserta tombol widget mengambang ke URL live / demo interaktif.
     */
    public function show(string $slug)
    {
        $allDemos = config('produk_demos', []);
        if (!array_key_exists($slug, $allDemos)) {
            abort(404);
        }

        $demo = $allDemos[$slug];
        $otherDemos = collect($allDemos)
            ->except($slug)
            ->values()
            ->all();
        $waNumber = UmkmDemoController::getWhatsappNumber();

        if (function_exists('setSeoMeta')) {
            setSeoMeta($demo['title'] . ' — Demo Proyek Interaktif', $demo['short_description']);
        }

        return view('produk.demo-detail', compact('demo', 'otherDemos', 'waNumber'));
    }

    /**
     * Tampilkan halaman preview interaktif layar penuh dengan switcher proyek & viewport.
     */
    public function live(Request $request, string $slug)
    {
        $allDemos = config('produk_demos', []);
        if (!array_key_exists($slug, $allDemos)) {
            abort(404);
        }

        $demo = $allDemos[$slug];
        $activeEntry = $demo['demo_entry'];
        $activeSubApp = null;
        $requestedApp = (string) $request->query('app', '');

        if (!empty($demo['sub_apps'])) {
            $activeSubApp = $demo['sub_apps'][0]['key'];
            foreach ($demo['sub_apps'] as $subApp) {
                if ($requestedApp !== '' && ($subApp['key'] ?? '') === $requestedApp) {
                    $activeEntry = $subApp['entry'];
                    $activeSubApp = $subApp['key'];
                    break;
                }
            }
        }

        $waNumber = UmkmDemoController::getWhatsappNumber();

        if (function_exists('setSeoMeta')) {
            setSeoMeta('Live Demo: ' . $demo['title'], $demo['short_description']);
        }

        return view('produk.demo-live', compact('demo', 'allDemos', 'activeEntry', 'activeSubApp', 'waNumber'));
    }
}
