<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\ProgramKursusController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ChatController;

Route::get('/test-update', function () { return 'Update is live!'; });

Route::get('/produk/saas', [\App\Http\Controllers\Produk\SaasKatalogController::class, 'index'])->name('produk.saas.index');
Route::get('/produk/demo', [\App\Http\Controllers\Produk\ProjectDemoController::class, 'index'])->name('produk.demo.index');
Route::get('/produk/demo/{slug}', [\App\Http\Controllers\Produk\ProjectDemoController::class, 'show'])->name('produk.demo.show');
Route::get('/produk/demo/{slug}/live', [\App\Http\Controllers\Produk\ProjectDemoController::class, 'live'])->name('produk.demo.live');
Route::get('/demo-umkm/{vertical?}', [\App\Http\Controllers\Produk\UmkmDemoController::class, 'show'])->name('produk.umkm.demo');

Route::get('/clear-cache-all', function () {
    \Illuminate\Support\Facades\Artisan::call('optimize:clear');
    if (function_exists('opcache_reset')) {
        @opcache_reset();
    }
    return 'Semua cache (termasuk view dan route) berhasil dibersihkan! Silakan kembali ke panel admin dan refresh (F5).';
});

Route::post('/chat-gemini', [ChatController::class, 'askGemini']);
// ==========================================
// ROUTE SEO
// ==========================================
Route::get('/sitemap.xml', function () {
    $layanans = \App\Models\Layanan::all();
    $programs = \App\Models\ProgramKursus::all();
    $portofolios = \App\Models\Portofolio::all();
    $artikels = \App\Models\Artikel::where('status', 'Published')->get();

    return response()->view('sitemap', [
        'layanans' => $layanans,
        'programs' => $programs,
        'portofolios' => $portofolios,
        'artikels' => $artikels,
    ])->header('Content-Type', 'text/xml');
});

// ==========================================
// ROUTE RESTAURANT (HOMEPAGE)
// ==========================================
Route::get('/restaurant', [\App\Http\Controllers\Resto\RestoLandingController::class, 'index'])->name('resto.landing');
Route::get('/Restaurant', function () { return redirect()->route('resto.landing'); });
Route::get('/restaurant/dashboard', function () { return redirect()->route('resto.dashboard'); });

Route::get('/restaurant/menu', [\App\Http\Controllers\Resto\RestoLandingController::class, 'menuPage'])->name('resto.menu');
Route::get('/restaurant/menu-digital', function () { return redirect()->route('resto.menu'); });

Route::get('/restaurant/reservasi', [\App\Http\Controllers\Resto\RestoLandingController::class, 'reservasiPage'])->name('resto.reservasi');
Route::get('/restaurant/reservasi-meja', function () { return redirect()->route('resto.reservasi'); });

Route::get('/restaurant/status-pesanan', [\App\Http\Controllers\Resto\RestoLandingController::class, 'statusPage'])->name('resto.status');
Route::get('/restaurant/status', function () { return redirect()->route('resto.status'); });
Route::get('/restaurant/kds', function () { return redirect()->route('resto.status'); });

Route::get('/restaurant/member-poin', [\App\Http\Controllers\Resto\RestoLandingController::class, 'memberInfoPage'])->name('resto.member.info');
Route::get('/restaurant/member', function () { return redirect()->route('resto.member.info'); });
Route::get('/restaurant/loyalty', function () { return redirect()->route('resto.member.info'); });

// ==========================================
// ROUTE DEMO RESTO (DEMO WEB RESTORAN)
// ==========================================
Route::get('/demo-resto', function () {
    return response()->file(public_path('demo_resto.html'));
});

// ==========================================
// ROUTE ICE.CORP CLIENT BIODATA FORM & API
// ==========================================
Route::get('/icecorp-form', function () {
    return redirect('/icecorp/form.html');
})->name('icecorp.form');
Route::post('/api/icecorp/leads', [\App\Http\Controllers\IcecorpLeadController::class, 'store'])
    ->middleware('throttle:15,1')
    ->name('api.icecorp.leads.store');

// ==========================================
// ROUTE BARBERSHOP (ATELIER GILT - PORTAL PENGUNJUNG & RESERVASI)
// ==========================================
Route::get('/barbershop', [\App\Http\Controllers\Barbershop\BarbershopVisitorController::class, 'index'])->name('barbershop.landing');
Route::get('/barbershop/reservasi', function () { return redirect('/barbershop?tab=reservasi'); });
Route::get('/barbershop/tiket', function () { return redirect('/barbershop?tab=tiket'); });
Route::get('/barbershop/profil', function () { return redirect('/barbershop?tab=profil'); });
Route::get('/barbershop/riwayat', function () { return redirect('/barbershop?tab=profil'); });
Route::post('/barbershop/reservasi', [\App\Http\Controllers\Barbershop\BarbershopVisitorController::class, 'storeReservasi'])->name('barbershop.reservasi.store');
Route::post('/barbershop/quick-login', [\App\Http\Controllers\Barbershop\BarbershopVisitorController::class, 'quickLogin'])->name('barbershop.quick_login');
Route::post('/barbershop/quick-logout', [\App\Http\Controllers\Barbershop\BarbershopVisitorController::class, 'quickLogout'])->name('barbershop.quick_logout');
Route::get('/barbershop/tiket/{code}', [\App\Http\Controllers\Barbershop\BarbershopVisitorController::class, 'getTiket'])->name('barbershop.tiket');

// ==========================================
// ROUTE L-CLEAN (PORTAL PENGUNJUNG LAUNDRY & BOOKING)
// ==========================================
Route::get('/clean', [\App\Http\Controllers\Clean\CleanLandingController::class, 'index'])->name('clean.landing');
Route::post('/clean/order', [\App\Http\Controllers\Clean\CleanLandingController::class, 'storePublicOrder'])->name('clean.order.store');
Route::get('/clean/layanan', function () { return redirect('/clean?tab=layanan'); });
Route::get('/clean/status', function () { return redirect('/clean?tab=status'); });
Route::get('/clean/pesan', function () { return redirect('/clean?tab=pesan'); });

// ==========================================
// ROUTE BENGKEL (LANDING PAGE & PORTAL BENGKEL MODERN)
// ==========================================
Route::get('/bengkel', [\App\Http\Controllers\Bengkel\BengkelLandingController::class, 'index'])->name('bengkel.landing');
Route::get('/bengkel/booking-servis', [\App\Http\Controllers\Bengkel\BengkelLandingController::class, 'bookingPage'])->name('bengkel.booking.page');
Route::get('/bengkel/live-tracking', [\App\Http\Controllers\Bengkel\BengkelLandingController::class, 'trackingPage'])->name('bengkel.tracking.page');
Route::get('/bengkel/tracking', function () { return redirect()->route('bengkel.tracking.page'); });
Route::get('/bengkel/garasi', [\App\Http\Controllers\Bengkel\BengkelLandingController::class, 'garasiPage'])->name('bengkel.garasi.page');
Route::get('/bengkel/garansi', function () { return redirect()->route('bengkel.garasi.page'); });
Route::get('/bengkel/garasi-member', function () { return redirect()->route('bengkel.garasi.page'); });
Route::get('/bengkel/member', function () { return redirect()->route('bengkel.garasi.page'); });
Route::get('/bengkel/stall', [\App\Http\Controllers\Bengkel\BengkelLandingController::class, 'stallPage'])->name('bengkel.stall.page');
Route::get('/bengkel/status-stall', function () { return redirect()->route('bengkel.stall.page'); });
Route::get('/bengkel/stall-status', function () { return redirect()->route('bengkel.stall.page'); });
Route::get('/bengkel/live-stall', function () { return redirect()->route('bengkel.stall.page'); });
Route::get('/bengkel/kapasitas', function () { return redirect()->route('bengkel.stall.page'); });
Route::get('/bengkel/bay', function () { return redirect()->route('bengkel.stall.page'); });
Route::post('/bengkel/lacak', [\App\Http\Controllers\Bengkel\BengkelLandingController::class, 'lacak'])->name('bengkel.lacak');
Route::post('/bengkel/booking', [\App\Http\Controllers\Bengkel\BengkelLandingController::class, 'storeBooking'])->name('bengkel.booking.store');

// ==========================================
// ROUTE BIMBEL (LANDING PAGE BIMBINGAN BELAJAR)
// ==========================================
Route::get('/bimbel', [\App\Http\Controllers\Bimbel\BimbelLandingController::class, 'index'])->name('bimbel.landing');
Route::get('/bimbel/beranda', [\App\Http\Controllers\Bimbel\BimbelLandingController::class, 'berandaPage'])->name('bimbel.beranda');
Route::get('/bimbel/program', [\App\Http\Controllers\Bimbel\BimbelLandingController::class, 'programPage'])->name('bimbel.program.page');
Route::get('/bimbel/pendaftaran', [\App\Http\Controllers\Bimbel\BimbelLandingController::class, 'pendaftaranPage'])->name('bimbel.pendaftaran');
Route::get('/bimbel/daftar-baru', function () { return redirect()->route('bimbel.pendaftaran'); });
Route::get('/bimbel/pendaftaran-baru', function () { return redirect()->route('bimbel.pendaftaran'); });
Route::get('/bimbel/registrasi', function () { return redirect()->route('bimbel.pendaftaran'); });
Route::get('/bimbel/tryout', [\App\Http\Controllers\Bimbel\BimbelLandingController::class, 'tryoutPage'])->name('bimbel.tryout');
Route::get('/bimbel/cek-nilai', function () { return redirect()->route('bimbel.tryout'); });
Route::get('/bimbel/hasil-tryout', function () { return redirect()->route('bimbel.tryout'); });
Route::get('/bimbel/portal', [\App\Http\Controllers\Bimbel\BimbelLandingController::class, 'portalPage'])->name('bimbel.portal');
Route::get('/bimbel/portal-siswa', function () { return redirect()->route('bimbel.portal'); });
Route::get('/bimbel/portal-ortu', function () { return redirect()->route('bimbel.portal'); });
Route::get('/bimbel-dashboard', function () { return redirect()->route('bimbel.portal'); });
Route::get('/bimbel/kontak', [\App\Http\Controllers\Bimbel\BimbelLandingController::class, 'kontakPage'])->name('bimbel.kontak');
Route::get('/bimbel/kontak-cabang', function () { return redirect()->route('bimbel.kontak'); });
Route::get('/bimbel/cabang', function () { return redirect()->route('bimbel.kontak'); });
Route::get('/bimbel/hubungi-kami', function () { return redirect()->route('bimbel.kontak'); });
Route::get('/bimbel/biaya', function () { return redirect()->route('bimbel.program.page'); });
Route::get('/bimbel/paket', function () { return redirect()->route('bimbel.program.page'); });
Route::get('/bimbel/program-biaya', function () { return redirect()->route('bimbel.program.page'); });
Route::get('/bimbel/rincian-biaya', function () { return redirect()->route('bimbel.program.page'); });
Route::post('/bimbel/daftar', [\App\Http\Controllers\Bimbel\BimbelLandingController::class, 'daftar'])->name('bimbel.daftar');

// ==========================================
// ROUTE L-PROSAL (SAAS PROPERTI - LANDING & INFORMASI PUBLIK)
// ==========================================
Route::get('/Prosal', [\App\Http\Controllers\Prosal\ProsalLandingController::class, 'index'])->name('prosal.landing');
Route::get('/prosal', function () { return redirect()->route('prosal.landing'); });
Route::get('/L-Prosal', function () { return redirect()->route('prosal.landing'); });
Route::get('/l-prosal', function () { return redirect()->route('prosal.landing'); });

// ==========================================
// ROUTE L-TRAVEL (SAAS TOUR & TRAVEL - LANDING & INFORMASI PUBLIK)
// ==========================================
Route::get('/Travel', [\App\Http\Controllers\Travel\TravelLandingController::class, 'index'])->name('travel.landing');
Route::get('/travel', function () { return redirect()->route('travel.landing'); });
Route::get('/L-Travel', function () { return redirect()->route('travel.landing'); });
Route::get('/l-travel', function () { return redirect()->route('travel.landing'); });

// ==========================================
// ROUTE SERVICE CENTER (LANDING & INFORMASI PUBLIK)
// ==========================================
Route::get('/ServiceCenter', [\App\Http\Controllers\Techfix\ServiceCenterLandingController::class, 'index'])->name('servicecenter.landing');
Route::get('/servicecenter', function () { return redirect()->route('servicecenter.landing'); });
Route::get('/service-center', function () { return redirect()->route('servicecenter.landing'); });
Route::get('/ServiceCenter/cek-tiket', [\App\Http\Controllers\Techfix\ServiceCenterLandingController::class, 'cekTiket'])->name('servicecenter.cek-tiket');
Route::get('/ServiceCenter/booking-servis', [\App\Http\Controllers\Techfix\ServiceCenterLandingController::class, 'bookingServis'])->name('servicecenter.booking-servis');
Route::get('/ServiceCenter/katalog-produk', [\App\Http\Controllers\Techfix\ServiceCenterLandingController::class, 'katalog'])->name('servicecenter.katalog');
Route::get('/ServiceCenter/katalog', function () { return redirect()->route('servicecenter.katalog'); });
Route::get('/ServiceCenter/cek-biaya', [\App\Http\Controllers\Techfix\ServiceCenterLandingController::class, 'cekBiaya'])->name('servicecenter.cek-biaya');
Route::get('/ServiceCenter/biaya', function () { return redirect()->route('servicecenter.cek-biaya'); });
Route::get('/ServiceCenter/estimasi', function () { return redirect()->route('servicecenter.cek-biaya'); });
Route::get('/servicecenter/lacak', [\App\Http\Controllers\Techfix\ServiceCenterLandingController::class, 'trackTicket'])->name('servicecenter.track');
Route::post('/servicecenter/booking', [\App\Http\Controllers\Techfix\ServiceCenterLandingController::class, 'storeBooking'])->name('servicecenter.booking');


// ==========================================
// ROUTE PUBLIC (LANDING PAGE - BLADE)
// ==========================================
Route::get('/', function () {
    setSeoMeta('Pelatihan Coding & Bootcamp IT Terbaik');
    $mitras = \App\Models\Mitra::latest()->get();
    $programs = \App\Models\ProgramKursus::oldest()->take(3)->get();
    $portofolios = \App\Models\Portofolio::latest()->take(6)->get();
    $artikels = \App\Models\Artikel::where('status', 'Published')->latest()->take(3)->get();
    return view('welcome', compact('mitras', 'programs', 'portofolios', 'artikels'));
});

Route::get('/layanan', function () {
    setSeoMeta('Layanan Kami');
    $layanans = \App\Models\Layanan::latest()->get();
    return view('layanan', compact('layanans')); 
});
Route::get('/layanan/detail/{slug}', function ($slug) {
    $layanan = \App\Models\Layanan::where('slug', $slug)->firstOrFail();
    setSeoMeta($layanan->name, $layanan->description);
    return view('detail-layanan', compact('layanan')); 
});

Route::post('/layanan/{id}/checkout', [\App\Http\Controllers\CheckoutLayananController::class, 'checkout']);
Route::get('/layanan/payment/success', [\App\Http\Controllers\CheckoutLayananController::class, 'paymentSuccess']);
Route::post('/xendit/layanan/callback', [\App\Http\Controllers\CheckoutLayananController::class, 'callback']);


Route::get('/tentang-kami', function () {
    setSeoMeta('Tentang Kami');
    $mitras = \App\Models\Mitra::latest()->get();
    return view('tentang-kami', compact('mitras'));
});

Route::get('/program-kursus', function () {
    setSeoMeta('Daftar Pelatihan Coding dan Kursus IT Lengkap');
    $programs = \App\Models\ProgramKursus::oldest()->paginate(9);
    return view('program-kursus', compact('programs'));
});
    Route::get('/pendaftaran-bootcamp', function () { return view('pendaftaran-bootcamp'); });
    Route::get('/pendaftaran-workshop', function () { return view('pendaftaran-workshop'); });
    Route::get('/daftar-event', function () { return view('daftar-event'); });
    Route::get('/pendaftaran-webinar', function () { return view('daftar-event'); });
    
    Route::post('/daftar-event', [\App\Http\Controllers\EventCheckoutController::class, 'checkout']);
    Route::post('/pendaftaran-webinar', [\App\Http\Controllers\EventCheckoutController::class, 'checkout']);
    Route::post('/pendaftaran-bootcamp', [\App\Http\Controllers\EventCheckoutController::class, 'checkout']);
    Route::post('/pendaftaran-workshop', [\App\Http\Controllers\EventCheckoutController::class, 'checkout']);
    Route::post('/program-kursus/{id}/checkout', [ProgramKursusController::class, 'checkout']);

Route::get('/status-pembayaran-bootcamp', function () {
    return view('status-pembayaran-bootcamp');
});

Route::get('/seminar-media/{path}', function (string $path) {
    $clean = ltrim(str_replace('\\', '/', $path), '/');
    abort_if(str_contains($clean, '..') || !str_starts_with($clean, 'seminar-events/'), 404);
    abort_unless(\Illuminate\Support\Facades\Storage::disk('public')->exists($clean), 404);
    return \Illuminate\Support\Facades\Storage::disk('public')->response($clean, null, [
        'Cache-Control' => 'public, max-age=86400',
    ]);
})->where('path', '.*')->name('seminar.media');

Route::get('/event-webinar', function () {
    setSeoMeta('Event & Webinar');
    $seminarEvents = \App\Models\SeminarCategory::active()
        ->where('is_public', true)
        ->withCount('profiles')
        ->orderByRaw('event_date IS NULL, event_date ASC')
        ->orderByDesc('created_at')
        ->get();
    return view('event-webinar', compact('seminarEvents'));
});
Route::get('/event-webinar/{slug}', function ($slug) {
    $event = \App\Models\SeminarCategory::active()
        ->where('is_public', true)
        ->withCount('profiles')
        ->where('slug', $slug)
        ->firstOrFail();
    setSeoMeta($event->name . ' - Event & Webinar Elcoding', $event->description ?: $event->name);
    $otherEvents = \App\Models\SeminarCategory::active()
        ->where('is_public', true)
        ->where('id', '!=', $event->id)
        ->withCount('profiles')
        ->orderByRaw('event_date IS NULL, event_date ASC')
        ->take(3)
        ->get();
    $whatsappNumber = \App\Models\Setting::getValue('contact_whatsapp_chat', '6281476652656');
    return view('seminar.event-detail', compact('event', 'whatsappNumber', 'otherEvents'));
})->name('seminar.event.show');

Route::get('/data-diri', function () {
    return view('data-diri');
});

Route::get('/pembayaran', function () {
    return view('pembayaran');
});

Route::get('/pembayaran-berhasil', function () {
    return view('pembayaran-berhasil');
});

Route::get('/daftar-event-berhasil', function () {
    return view('daftar-event-berhasil');
});

Route::get('/event-webinar/payment/success', [\App\Http\Controllers\EventCheckoutController::class, 'paymentSuccess']);
Route::post('/xendit/event/callback', [\App\Http\Controllers\EventCheckoutController::class, 'callback']);

Route::get('/silabus', function () {
    return view('silabus');
});

Route::get('/program-kursus/{id}/silabus', function ($id) {
    $program = \App\Models\ProgramKursus::find($id);
    return view('silabus', compact('program'));
});

Route::get('/program-kursus/{id}', [ProgramKursusController::class, 'show']);
Route::get('/payment/success', [ProgramKursusController::class, 'paymentSuccess']);
Route::post('/xendit/callback', [ProgramKursusController::class, 'callback']);

Route::get('/portofolio', function () {
    setSeoMeta('Portofolio Kami');
    $portofolios = \App\Models\Portofolio::latest()->paginate(9);
    return view('portofolio', compact('portofolios'));
});

Route::get('/portofolio/{id}', function ($id) {
    $portofolio = \App\Models\Portofolio::findOrFail($id);
    setSeoMeta($portofolio->title);
    return view('portofolio-detail', compact('portofolio'));
});

Route::get('/blog', function () {
    setSeoMeta('Blog');
    $query = \App\Models\Artikel::where('status', 'Published');
    
    if (request('search')) {
        $query->where('title', 'like', '%' . request('search') . '%');
    }
    
    $artikels = $query->latest()->paginate(8);
    
    $recentPosts = \App\Models\Artikel::where('status', 'Published')->latest()->take(3)->get();
    
    $categories = \App\Models\Artikel::select('category', \Illuminate\Support\Facades\DB::raw('count(*) as count'))
                    ->where('status', 'Published')
                    ->groupBy('category')
                    ->get();
                    
    return view('artikel', compact('artikels', 'recentPosts', 'categories'));
});

Route::get('/blog/{id}', function ($id) {
    $artikel = \App\Models\Artikel::findOrFail($id);
    setSeoMeta($artikel->title, $artikel->content);
    
    $recentPosts = \App\Models\Artikel::where('status', 'Published')->latest()->take(3)->get();
    
    $categories = \App\Models\Artikel::select('category', \Illuminate\Support\Facades\DB::raw('count(*) as count'))
                    ->where('status', 'Published')
                    ->groupBy('category')
                    ->get();
                    
    return view('artikel-detail', compact('artikel', 'recentPosts', 'categories'));
});

Route::get('/kontak', function () {
    setSeoMeta('Hubungi Kami');
    return view('kontak');
});

Route::get('/artikel/{id}', function ($id) {
    $artikel = \App\Models\Artikel::findOrFail($id);
    setSeoMeta($artikel->title, $artikel->content);
    return view('artikel-detail', compact('artikel'));
});



// ==========================================
// ROUTE DEMO ATELIER BARBERSHOP (TANPA LOGIN)
// ==========================================
Route::get('/booking', [\App\Http\Controllers\Barbershop\BarbershopDashboardController::class, 'booking'])->name('booking');
Route::get('/pelanggan', [\App\Http\Controllers\Barbershop\BarbershopDashboardController::class, 'pelanggan'])->name('pelanggan');
Route::get('/antrean', [\App\Http\Controllers\Barbershop\BarbershopDashboardController::class, 'antrean'])->name('antrean');
Route::get('/membership', [\App\Http\Controllers\Barbershop\BarbershopDashboardController::class, 'membership'])->name('membership');
Route::get('/treatment', [\App\Http\Controllers\Barbershop\BarbershopDashboardController::class, 'treatment'])->name('treatment');
Route::get('/kasir', [\App\Http\Controllers\Barbershop\BarbershopDashboardController::class, 'kasir'])->name('kasir');
Route::get('/komisi', [\App\Http\Controllers\Barbershop\BarbershopDashboardController::class, 'komisi'])->name('komisi');
Route::get('/reminder', [\App\Http\Controllers\Barbershop\BarbershopDashboardController::class, 'reminder'])->name('reminder');
Route::get('/promo-whatsapp', [\App\Http\Controllers\Barbershop\BarbershopDashboardController::class, 'reminder'])->name('promo-whatsapp');

// ==========================================
// ROUTE DASHBOARD & ADMIN AREA (REACT)
// ==========================================
Route::middleware(['auth', 'verified'])->group(function () {
    
    // 1. Route Beranda / Dashboard
    Route::get('/dashboard', [\App\Http\Controllers\Admin\DashboardController::class, 'index'])->name('dashboard');

    Route::prefix('admin')->middleware('admin')->group(function () {
        Route::redirect('/', '/dashboard');
        Route::redirect('/dashboard', '/dashboard');
        Route::get('/aktivitas', [AdminController::class, 'aktivitas']);
        
        // Layanan CRUD
        Route::get('/layanan', [\App\Http\Controllers\Admin\LayananController::class, 'index']);
        Route::get('/layanan/create', [\App\Http\Controllers\Admin\LayananController::class, 'create']);
        Route::post('/layanan', [\App\Http\Controllers\Admin\LayananController::class, 'store']);
        Route::get('/layanan/{id}/edit', [\App\Http\Controllers\Admin\LayananController::class, 'edit']);
        Route::put('/layanan/{id}', [\App\Http\Controllers\Admin\LayananController::class, 'update']);
        Route::delete('/layanan/{id}', [\App\Http\Controllers\Admin\LayananController::class, 'destroy']);
        
        // Mitra CRUD
        Route::get('/mitra', [AdminController::class, 'mitra']);
        Route::get('/mitra/create', [AdminController::class, 'createMitra']);
        Route::post('/mitra', [AdminController::class, 'storeMitra']);
        Route::get('/mitra/{id}/edit', [AdminController::class, 'editMitra']);
        Route::put('/mitra/{id}', [AdminController::class, 'updateMitra']);
        Route::delete('/mitra/{id}', [AdminController::class, 'destroyMitra']);

        // Program Kursus CRUD
        Route::get('/program-kursus', [AdminController::class, 'programKursus']);
        Route::get('/program-kursus/create', [AdminController::class, 'createProgram']);
        Route::post('/program-kursus', [AdminController::class, 'storeProgram']);
        Route::get('/program-kursus/{id}/edit', [AdminController::class, 'editProgram']);
        Route::put('/program-kursus/{id}', [AdminController::class, 'updateProgram']);
        Route::delete('/program-kursus/{id}', [AdminController::class, 'destroyProgram']);
        
        // Modules (Silabus/Kurikulum)
        Route::get('/program-kursus/{program_id}/modules', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'index'])->name('admin.program.modules.index');
        Route::get('/program-kursus/{program_id}/modules/create', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'create'])->name('admin.program.modules.create');
        Route::post('/program-kursus/{program_id}/modules', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'store'])->name('admin.program.modules.store');
        Route::get('/program-kursus/{program_id}/modules/{id}/edit', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'edit'])->name('admin.program.modules.edit');
        Route::put('/program-kursus/{program_id}/modules/{id}', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'update'])->name('admin.program.modules.update');
        Route::delete('/program-kursus/{program_id}/modules/{id}', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'destroy'])->name('admin.program.modules.destroy');
        
        // Quiz Builder
        Route::get('/program-kursus/{program_id}/modules/{id}/quiz', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'quizBuilder'])->name('admin.program.modules.quiz');
        Route::post('/program-kursus/{program_id}/modules/{id}/quiz', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'storeQuestion'])->name('admin.program.modules.quiz.store');
        Route::delete('/program-kursus/{program_id}/modules/{id}/quiz/{question_id}', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'destroyQuestion'])->name('admin.program.modules.quiz.destroy');

        // Event Modules
        Route::get('/event/{event_id}/modules', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'indexEvent'])->name('admin.event.modules.index');
        Route::get('/event/{event_id}/modules/create', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'createEvent'])->name('admin.event.modules.create');
        Route::post('/event/{event_id}/modules', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'storeEvent'])->name('admin.event.modules.store');
        Route::get('/event/{event_id}/modules/{id}/edit', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'editEvent'])->name('admin.event.modules.edit');
        Route::put('/event/{event_id}/modules/{id}', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'updateEvent'])->name('admin.event.modules.update');
        Route::delete('/event/{event_id}/modules/{id}', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'destroyEvent'])->name('admin.event.modules.destroy');
        
        // Event Quiz Builder
        Route::get('/event/{event_id}/modules/{id}/quiz', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'quizBuilderEvent'])->name('admin.event.modules.quiz');
        Route::post('/event/{event_id}/modules/{id}/quiz', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'storeQuestionEvent'])->name('admin.event.modules.quiz.store');
        Route::delete('/event/{event_id}/modules/{id}/quiz/{question_id}', [\App\Http\Controllers\Admin\ProgramModuleController::class, 'destroyQuestionEvent'])->name('admin.event.modules.quiz.destroy');

        // Event & Webinar CRUD
        Route::get('/event', [\App\Http\Controllers\Admin\EventController::class, 'index']);
        Route::get('/event/create', [\App\Http\Controllers\Admin\EventController::class, 'create']);
        Route::post('/event', [\App\Http\Controllers\Admin\EventController::class, 'store']);
        Route::get('/event/{id}/edit', [\App\Http\Controllers\Admin\EventController::class, 'edit']);
        Route::put('/event/{id}', [\App\Http\Controllers\Admin\EventController::class, 'update']);
        Route::delete('/event/{id}', [\App\Http\Controllers\Admin\EventController::class, 'destroy']);

        // Portofolio CRUD
        Route::get('/portofolio', [AdminController::class, 'portofolio']);
        Route::get('/portofolio/create', [AdminController::class, 'createPortofolio']);
        Route::post('/portofolio', [AdminController::class, 'storePortofolio']);
        Route::get('/portofolio/{id}/edit', [AdminController::class, 'editPortofolio']);
        Route::put('/portofolio/{id}', [AdminController::class, 'updatePortofolio']);
        Route::delete('/portofolio/{id}', [AdminController::class, 'destroyPortofolio']);

        // Kategori Portofolio CRUD
        Route::get('/kategori-portofolio', [AdminController::class, 'kategoriPortofolio']);
        Route::post('/kategori-portofolio', [AdminController::class, 'storeKategoriPortofolio']);
        Route::put('/kategori-portofolio/{id}', [AdminController::class, 'updateKategoriPortofolio']);
        Route::delete('/kategori-portofolio/{id}', [AdminController::class, 'destroyKategoriPortofolio']);
        // Artikel CRUD
        Route::get('/artikel', [AdminController::class, 'artikel']);
        Route::get('/artikel/create', [AdminController::class, 'createArtikel']);
        Route::post('/artikel', [AdminController::class, 'storeArtikel']);
        Route::get('/artikel/{id}/edit', [AdminController::class, 'editArtikel']);
        Route::put('/artikel/{id}', [AdminController::class, 'updateArtikel']);
        Route::delete('/artikel/{id}', [AdminController::class, 'destroyArtikel']);

        // Upload Gambar Rich Text Editor
        Route::post('/upload-image', [AdminController::class, 'uploadEditorImage']);

        // Pengaturan Situs
        Route::get('/settings', [AdminController::class, 'settings']);
        Route::post('/settings', [AdminController::class, 'updateSettings']);
        
        // MoU
        Route::get('/mou', [\App\Http\Controllers\Admin\MouController::class, 'index']);
        Route::get('/mou/create', [\App\Http\Controllers\Admin\MouController::class, 'create']);
        Route::post('/mou', [\App\Http\Controllers\Admin\MouController::class, 'store']);
        Route::get('/mou/{id}/edit', [\App\Http\Controllers\Admin\MouController::class, 'edit']);
        Route::put('/mou/{id}', [\App\Http\Controllers\Admin\MouController::class, 'update']);
        Route::delete('/mou/{id}', [\App\Http\Controllers\Admin\MouController::class, 'destroy']);
        Route::get('/mou/{id}', [\App\Http\Controllers\Admin\MouController::class, 'show']);
        Route::get('/mou/{id}/pdf', [\App\Http\Controllers\Admin\MouController::class, 'downloadPdf']);
        Route::get('/mou/{id}/invoice', [\App\Http\Controllers\Admin\MouController::class, 'downloadInvoicePdf']);

        // Transaksi & Pembayaran Kursus
        Route::get('/orders', [\App\Http\Controllers\Admin\OrderController::class, 'index']);
        Route::put('/orders/{id}/status', [\App\Http\Controllers\Admin\OrderController::class, 'updateStatus']);
        Route::delete('/orders/{id}', [\App\Http\Controllers\Admin\OrderController::class, 'destroy']);

        // Manajemen PKL & Magang
        Route::get('/pkl', [\App\Http\Controllers\Admin\PklManagementController::class, 'index'])->name('admin.pkl.index');
        Route::get('/pkl/create', [\App\Http\Controllers\Admin\PklManagementController::class, 'create'])->name('admin.pkl.create');
        Route::post('/pkl', [\App\Http\Controllers\Admin\PklManagementController::class, 'store'])->name('admin.pkl.store');
        Route::get('/pkl/{id}', [\App\Http\Controllers\Admin\PklManagementController::class, 'show'])->name('admin.pkl.show');
        Route::get('/pkl/{id}/edit', [\App\Http\Controllers\Admin\PklManagementController::class, 'edit'])->name('admin.pkl.edit');
        Route::put('/pkl/{id}', [\App\Http\Controllers\Admin\PklManagementController::class, 'update'])->name('admin.pkl.update');
        Route::put('/pkl/{id}/toggle-status', [\App\Http\Controllers\Admin\PklManagementController::class, 'toggleStatus'])->name('admin.pkl.toggleStatus');
        Route::delete('/pkl/{id}', [\App\Http\Controllers\Admin\PklManagementController::class, 'destroy'])->name('admin.pkl.destroy');
        Route::post('/pkl/{id}/assign-mentor', [\App\Http\Controllers\Admin\PklManagementController::class, 'assignMentor'])->name('admin.pkl.assignMentor');
        Route::post('/pkl/{id}/add-task', [\App\Http\Controllers\Admin\PklManagementController::class, 'addTask'])->name('admin.pkl.addTask');
        Route::post('/pkl/task/{taskId}/grade', [\App\Http\Controllers\Admin\PklManagementController::class, 'gradeTask'])->name('admin.pkl.gradeTask');
        Route::post('/pkl/{id}/add-quiz', [\App\Http\Controllers\Admin\PklManagementController::class, 'addQuiz'])->name('admin.pkl.addQuiz');
        Route::post('/pkl/{id}/add-invoice', [\App\Http\Controllers\Admin\PklManagementController::class, 'addInvoice'])->name('admin.pkl.addInvoice');
        Route::put('/pkl/invoice/{invoiceId}/status', [\App\Http\Controllers\Admin\PklManagementController::class, 'updateInvoiceStatus'])->name('admin.pkl.invoiceStatus');
        Route::put('/pkl/invoice/{invoiceId}/items', [\App\Http\Controllers\Admin\PklManagementController::class, 'updateInvoiceItems'])->name('admin.pkl.invoiceItems');
        Route::delete('/pkl/invoice/{invoiceId}', [\App\Http\Controllers\Admin\PklManagementController::class, 'destroyInvoice'])->name('admin.pkl.destroyInvoice');
        Route::post('/pkl/{id}/issue-certificate', [\App\Http\Controllers\Admin\PklManagementController::class, 'issueCertificate'])->name('admin.pkl.issueCertificate');
        Route::get('/pkl/{id}/download-certificate', [\App\Http\Controllers\Admin\PklManagementController::class, 'downloadCertificate'])->name('admin.pkl.downloadCertificate');
        Route::post('/pkl/{id}/upload-material', [\App\Http\Controllers\Admin\PklManagementController::class, 'uploadMaterial'])->name('admin.pkl.uploadMaterial');
        Route::delete('/pkl/material/{materialId}', [\App\Http\Controllers\Admin\PklManagementController::class, 'destroyMaterial'])->name('admin.pkl.destroyMaterial');
        Route::post('/users/{id}/rfid', [\App\Http\Controllers\RfidController::class, 'assignRfid'])->name('admin.users.assignRfid');

        // Manajemen Seminar, Kategori, Promo & Benefit
        Route::prefix('seminar')->name('admin.seminar.')->group(function () {
            Route::get('/categories', [\App\Http\Controllers\Admin\SeminarCategoryController::class, 'index'])->name('categories.index');
            Route::get('/categories/create', [\App\Http\Controllers\Admin\SeminarCategoryController::class, 'create'])->name('categories.create');
            Route::post('/categories', [\App\Http\Controllers\Admin\SeminarCategoryController::class, 'store'])->name('categories.store');
            Route::get('/categories/{id}/edit', [\App\Http\Controllers\Admin\SeminarCategoryController::class, 'edit'])->name('categories.edit');
            Route::put('/categories/{id}', [\App\Http\Controllers\Admin\SeminarCategoryController::class, 'update'])->name('categories.update');
            Route::put('/categories/{id}/toggle', [\App\Http\Controllers\Admin\SeminarCategoryController::class, 'toggleActive'])->name('categories.toggle');
            Route::delete('/categories/{id}', [\App\Http\Controllers\Admin\SeminarCategoryController::class, 'destroy'])->name('categories.destroy');

            Route::get('/promos', [\App\Http\Controllers\Admin\SeminarPromoController::class, 'index'])->name('promos.index');
            Route::get('/promos/create', [\App\Http\Controllers\Admin\SeminarPromoController::class, 'create'])->name('promos.create');
            Route::post('/promos', [\App\Http\Controllers\Admin\SeminarPromoController::class, 'store'])->name('promos.store');
            Route::get('/promos/{id}/edit', [\App\Http\Controllers\Admin\SeminarPromoController::class, 'edit'])->name('promos.edit');
            Route::put('/promos/{id}', [\App\Http\Controllers\Admin\SeminarPromoController::class, 'update'])->name('promos.update');
            Route::put('/promos/{id}/toggle', [\App\Http\Controllers\Admin\SeminarPromoController::class, 'toggleActive'])->name('promos.toggle');
            Route::delete('/promos/{id}', [\App\Http\Controllers\Admin\SeminarPromoController::class, 'destroy'])->name('promos.destroy');

            Route::get('/participants', [\App\Http\Controllers\Admin\SeminarParticipantController::class, 'index'])->name('participants.index');
            Route::get('/participants/{id}', [\App\Http\Controllers\Admin\SeminarParticipantController::class, 'show'])->name('participants.show');
            Route::get('/participants/{id}/payment-proof', [\App\Http\Controllers\SeminarRegisterController::class, 'showPaymentProof'])->name('participants.payment-proof');
            Route::put('/participants/{id}/status', [\App\Http\Controllers\Admin\SeminarParticipantController::class, 'updateStatus'])->name('participants.updateStatus');
            Route::post('/participants/{id}/assign-promo', [\App\Http\Controllers\Admin\SeminarParticipantController::class, 'assignPromo'])->name('participants.assignPromo');
            Route::delete('/participants/{id}/promos/{promoParticipantId}', [\App\Http\Controllers\Admin\SeminarParticipantController::class, 'removePromo'])->name('participants.removePromo');
            Route::put('/participants/{id}/promos/{promoParticipantId}/status', [\App\Http\Controllers\Admin\SeminarParticipantController::class, 'updatePromoStatus'])->name('participants.updatePromoStatus');
            Route::post('/participants/{id}/contact', [\App\Http\Controllers\Admin\SeminarParticipantController::class, 'logContact'])->name('participants.contact');
            Route::delete('/participants/{id}', [\App\Http\Controllers\Admin\SeminarParticipantController::class, 'destroy'])->name('participants.destroy');
        });

        // Biodata Calon Klien ICE.CORP
        Route::prefix('icecorp-leads')->name('admin.icecorp-leads.')->group(function () {
            Route::get('/', [\App\Http\Controllers\Admin\IcecorpLeadController::class, 'index'])->name('index');
            Route::get('/export-csv', [\App\Http\Controllers\Admin\IcecorpLeadController::class, 'exportCsv'])->name('export');
            Route::get('/{id}', [\App\Http\Controllers\Admin\IcecorpLeadController::class, 'show'])->name('show');
            Route::put('/{id}/status', [\App\Http\Controllers\Admin\IcecorpLeadController::class, 'updateStatus'])->name('updateStatus');
            Route::delete('/{id}', [\App\Http\Controllers\Admin\IcecorpLeadController::class, 'destroy'])->name('destroy');
        });
    });
});

// ==========================================
// ROUTE INTEGRASI RFID (PRESENSI & QUICK LOGIN)
// ==========================================
Route::get('/presensi-rfid', [\App\Http\Controllers\RfidController::class, 'terminal'])->name('presensi.rfid');
Route::post('/api/rfid/scan', [\App\Http\Controllers\RfidController::class, 'scanAttendance'])->name('rfid.scan');
Route::post('/login/rfid', [\App\Http\Controllers\RfidController::class, 'loginWithRfid'])->name('login.rfid');

// ==========================================
// ROUTE PILIH PERAN & SEMINAR (ONBOARDING)
// ==========================================
Route::middleware('auth')->group(function () {
    Route::get('/pilih-peran', [\App\Http\Controllers\RoleSelectionController::class, 'show'])->name('register.choose-role');
});
Route::get('/register-seminar', [\App\Http\Controllers\SeminarRegisterController::class, 'showRegistrationForm'])->name('register.seminar');
Route::post('/register-seminar', [\App\Http\Controllers\SeminarRegisterController::class, 'register'])->name('register.seminar.store');

// ==========================================
// ROUTE PORTAL PESERTA SEMINAR
// ==========================================
Route::middleware(['auth', 'seminar.access'])->prefix('seminar')->name('seminar.')->group(function () {
    Route::get('/dashboard', [\App\Http\Controllers\SeminarDashboardController::class, 'dashboard'])->name('dashboard');
    Route::get('/my-promos', [\App\Http\Controllers\SeminarDashboardController::class, 'myPromos'])->name('my-promos');
    Route::post('/promos/{promo}/interest', [\App\Http\Controllers\SeminarDashboardController::class, 'expressInterest'])->name('promos.interest');
    Route::delete('/promos/{promo}/interest', [\App\Http\Controllers\SeminarDashboardController::class, 'cancelInterest'])->name('promos.cancel-interest');
    Route::get('/profile', [\App\Http\Controllers\SeminarDashboardController::class, 'profile'])->name('profile');
    Route::put('/profile', [\App\Http\Controllers\SeminarDashboardController::class, 'updateProfile'])->name('profile.update');
});

// ==========================================
// ROUTE PKL / MAGANG & SERTIFIKAT (PUBLIC)
// ==========================================
Route::get('/register-pkl', [\App\Http\Controllers\PklRegisterController::class, 'showRegistrationForm'])->name('register.pkl');
Route::post('/register-pkl', [\App\Http\Controllers\PklRegisterController::class, 'register'])->name('register.pkl.store');
Route::get('/verifikasi-sertifikat/{code?}', [\App\Http\Controllers\CertificateVerificationController::class, 'verify'])->name('verifikasi.sertifikat');

// ==========================================
// ROUTE PORTAL PESERTA PKL / MAGANG
// ==========================================
Route::middleware(['auth', 'pkl.access'])->prefix('pkl')->name('pkl.')->group(function () {
    Route::get('/dashboard', [\App\Http\Controllers\PklStudentDashboardController::class, 'dashboard'])->name('dashboard');
    Route::get('/profile', [\App\Http\Controllers\PklStudentDashboardController::class, 'profile'])->name('profile');
    Route::put('/profile', [\App\Http\Controllers\PklStudentDashboardController::class, 'updateProfile'])->name('profile.update');
    Route::get('/tasks', [\App\Http\Controllers\PklStudentDashboardController::class, 'tasks'])->name('tasks');
    Route::post('/tasks/{id}/submit', [\App\Http\Controllers\PklStudentDashboardController::class, 'submitTask'])->name('tasks.submit');
    Route::get('/progress', [\App\Http\Controllers\PklStudentDashboardController::class, 'progress'])->name('progress');
    Route::get('/modules', [\App\Http\Controllers\PklStudentDashboardController::class, 'modules'])->name('modules');
    Route::post('/modules/{id}/complete', [\App\Http\Controllers\PklStudentDashboardController::class, 'completeModule'])->name('modules.complete');
    Route::get('/invoices', [\App\Http\Controllers\PklStudentDashboardController::class, 'invoices'])->name('invoices');
    Route::post('/invoices/{id}/proof', [\App\Http\Controllers\PklStudentDashboardController::class, 'uploadInvoiceProof'])->name('invoices.proof');
    Route::get('/portfolio', [\App\Http\Controllers\PklStudentDashboardController::class, 'portfolio'])->name('portfolio');
    Route::post('/portfolio', [\App\Http\Controllers\PklStudentDashboardController::class, 'storePortfolio'])->name('portfolio.store');
    Route::delete('/portfolio/{id}', [\App\Http\Controllers\PklStudentDashboardController::class, 'destroyPortfolio'])->name('portfolio.destroy');
    Route::get('/certificate', [\App\Http\Controllers\PklStudentDashboardController::class, 'certificate'])->name('certificate');
    Route::get('/certificate/download', [\App\Http\Controllers\PklStudentDashboardController::class, 'downloadCertificate'])->name('certificate.download');
    Route::get('/history', [\App\Http\Controllers\PklStudentDashboardController::class, 'history'])->name('history');
    
    // Eksplorasi Detail
    Route::get('/program-kursus/{id}', [\App\Http\Controllers\PklStudentDashboardController::class, 'programDetail'])->name('program.detail');
    Route::get('/event/{id}', [\App\Http\Controllers\PklStudentDashboardController::class, 'eventDetail'])->name('event.detail');

    // Checkout / Pendaftaran dari portal
    Route::get('/program-kursus/{id}/checkout', [\App\Http\Controllers\PklCheckoutController::class, 'checkoutProgram'])->name('program.checkout');
    Route::post('/program-kursus/{id}/checkout', [\App\Http\Controllers\PklCheckoutController::class, 'processProgram'])->name('program.checkout.process');
    
    Route::get('/event/{id}/checkout', [\App\Http\Controllers\PklCheckoutController::class, 'checkoutEvent'])->name('event.checkout');
    Route::post('/event/{id}/checkout', [\App\Http\Controllers\PklCheckoutController::class, 'processEvent'])->name('event.checkout.process');
});

// ==========================================
// ROUTE PROFILE
// ==========================================
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// ==========================================
// ROUTE MEMBER AREA (KARTU LOGIN)
// ==========================================
Route::middleware('auth:member,web')->prefix('member')->group(function () {
    Route::get('/dashboard', [\App\Http\Controllers\Member\MemberDashboardController::class, 'index'])->name('member.dashboard');
    Route::get('/learning-modul', [\App\Http\Controllers\Member\MemberController::class, 'learningModul'])->name('member.learning-modul');
    Route::get('/asesmen', [\App\Http\Controllers\Member\MemberController::class, 'asesmen'])->name('member.asesmen');
    Route::get('/invoice', [\App\Http\Controllers\Member\MemberController::class, 'invoice'])->name('member.invoice');

    Route::post('/logout', function (\Illuminate\Http\Request $request) {
        \Illuminate\Support\Facades\Auth::guard('member')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect('/');
    })->name('member.logout');
});

require __DIR__.'/auth.php';
require __DIR__.'/dashboards.php';