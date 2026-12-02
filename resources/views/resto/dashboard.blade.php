@extends('layouts.resto-admin')

@section('title', 'RestoHub OS — Kasir & Order Meja')

@section('topbar_right')
    <button
        type="button"
        @click="ticketOpen = true"
        class="lg:hidden btn"
        data-variant="primary"
        data-size="sm"
    >
        <i class="fas fa-receipt"></i>
        <span>Meja {{ $activeTicket['meja_id'] }} ({{ count($activeTicket['items']) }})</span>
    </button>
@endsection

@php
    $allTables = array_merge($indoorTables, $outdoorTables);
    $occupiedCount = collect($allTables)->filter(fn($t) => in_array($t['status'] ?? '', ['occupied', 'terisi', 'billed']))->count();
    $menuCategories = collect($menuKatalog)->pluck('kategori')->filter()->unique()->values()->all();
@endphp

@section('content')
<div
    x-data="restoPos({
        initialServiceMode: 'dine_in',
        initialCategory: 'Semua',
        initialPaymentMethod: 'Tunai Pas'
    })"
    @resto-close-modals.window="closePosModals()"
    @keydown.window="handlePosShortcuts($event)"
    class="flex-1 flex min-w-0 min-h-0 overflow-hidden w-full"
>
    <!-- CENTER WORKSPACE: TOOLBAR, KPIS, FLOOR PLAN & MENU -->
    <main class="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 min-w-0">

        <!-- Unified Contextual POS Toolbar -->
        <section class="card bg-card p-3 sm:p-4 gap-3 shadow-xs">
            <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                <!-- Service Mode Switcher -->
                <div class="flex items-center gap-1.5 overflow-x-auto pb-1 xl:pb-0">
                    <button
                        type="button"
                        @click="serviceMode = 'dine_in'"
                        :data-variant="serviceMode === 'dine_in' ? 'primary' : 'outline'"
                        data-size="sm"
                        class="btn shrink-0"
                    >
                        <i class="fas fa-utensils"></i>
                        <span>Dine-In ({{ $serviceCounters['dine_in'] }})</span>
                    </button>
                    <button
                        type="button"
                        @click="serviceMode = 'takeaway'; window.restoToast('Mode Takeaway aktif.', 'info')"
                        :data-variant="serviceMode === 'takeaway' ? 'primary' : 'outline'"
                        data-size="sm"
                        class="btn shrink-0"
                    >
                        <i class="fas fa-bag-shopping"></i>
                        <span>Takeaway ({{ $serviceCounters['takeaway'] }})</span>
                    </button>
                    <button
                        type="button"
                        @click="serviceMode = 'online'; window.restoToast('Mode Online / Ojol aktif.', 'info')"
                        :data-variant="serviceMode === 'online' ? 'primary' : 'outline'"
                        data-size="sm"
                        class="btn shrink-0"
                    >
                        <i class="fas fa-motorcycle"></i>
                        <span>Online ({{ $serviceCounters['online'] }})</span>
                    </button>
                    <button
                        type="button"
                        @click="serviceMode = 'qr'; window.restoToast('Mode QR Self-Order aktif.', 'info')"
                        :data-variant="serviceMode === 'qr' ? 'primary' : 'outline'"
                        data-size="sm"
                        class="btn shrink-0"
                    >
                        <i class="fas fa-qrcode"></i>
                        <span>QR Order ({{ $serviceCounters['qr_self_order'] }})</span>
                    </button>
                </div>

                <!-- Search & Primary Actions -->
                <div class="flex flex-wrap items-center gap-2">
                    <div class="relative flex-1 sm:flex-none sm:w-56">
                        <i class="fas fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs pointer-events-none"></i>
                        <input
                            x-ref="searchInput"
                            x-model.trim="searchQuery"
                            type="text"
                            id="menuSearch"
                            placeholder="Cari meja atau menu (F2)"
                            class="input pl-8 h-8 text-xs bg-background"
                        >
                        <button
                            type="button"
                            x-show="searchQuery.length > 0"
                            x-cloak
                            @click="searchQuery = ''"
                            aria-label="Hapus pencarian"
                            class="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs"
                        >
                            <i class="fas fa-xmark"></i>
                        </button>
                    </div>

                    <button
                        type="button"
                        @click="openNewTable('indoor')"
                        class="btn"
                        data-variant="primary"
                        data-size="sm"
                    >
                        <i class="fas fa-plus"></i>
                        <span>Buka Meja</span>
                    </button>

                    <button
                        type="button"
                        @click="modalNewMenu = true"
                        class="btn"
                        data-variant="outline"
                        data-size="sm"
                    >
                        <i class="fas fa-utensils text-primary"></i>
                        <span>Tambah Menu</span>
                    </button>

                    <form action="{{ route('resto.demo_data') }}" method="POST" class="inline">
                        @csrf
                        <button
                            type="submit"
                            class="btn bg-amber-500 hover:bg-amber-600 text-white border-transparent"
                            data-size="sm"
                            title="Muat data contoh meja, menu, KDS, inventaris &amp; transaksi"
                        >
                            <i class="fas fa-wand-magic-sparkles"></i>
                            <span>Muat Demo</span>
                        </button>
                    </form>
                </div>
            </div>

            <!-- Aligned Status Legend & Anchor Quick-Jump -->
            <div class="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-border text-xs">
                <div class="flex items-center gap-4">
                    <button
                        type="button"
                        @click="document.getElementById('floorPlanSection').scrollIntoView({ behavior: 'smooth' })"
                        class="font-semibold text-primary hover:underline cursor-pointer flex items-center gap-1.5"
                    >
                        <i class="fas fa-border-all"></i>
                        <span>Denah Meja</span>
                    </button>
                    <button
                        type="button"
                        @click="document.getElementById('katalogSection').scrollIntoView({ behavior: 'smooth' })"
                        class="font-medium text-muted-foreground hover:text-foreground cursor-pointer flex items-center gap-1.5"
                    >
                        <i class="fas fa-book-open"></i>
                        <span>Katalog Menu</span>
                    </button>
                </div>

                <div class="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-emerald-500"></span> Siap Pakai</span>
                    <span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-amber-500"></span> Terisi</span>
                    <span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-blue-500"></span> Cetak Bill</span>
                    <span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-violet-500"></span> Reservasi</span>
                </div>
            </div>
        </section>

        <!-- Compact Operational KPI Strip -->
        <section class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div class="card bg-card p-4 gap-1 shadow-xs">
                <span class="text-xs font-medium text-muted-foreground">Meja Terisi</span>
                <div class="flex items-baseline justify-between gap-2">
                    <span class="font-heading text-2xl font-bold text-foreground">{{ $occupiedCount }}</span>
                    <span class="text-xs text-muted-foreground">dari {{ count($allTables) }} meja</span>
                </div>
            </div>
            <div class="card bg-card p-4 gap-1 shadow-xs">
                <span class="text-xs font-medium text-muted-foreground">Total Meja</span>
                <div class="flex items-baseline justify-between gap-2">
                    <span class="font-heading text-2xl font-bold text-foreground">{{ count($allTables) }}</span>
                    <span class="text-xs text-muted-foreground">{{ count($indoorTables) }} in &bull; {{ count($outdoorTables) }} out</span>
                </div>
            </div>
            <div class="card bg-card p-4 gap-1 shadow-xs">
                <span class="text-xs font-medium text-muted-foreground">Katalog Menu</span>
                <div class="flex items-baseline justify-between gap-2">
                    <span class="font-heading text-2xl font-bold text-foreground">{{ count($menuKatalog) }}</span>
                    <span class="text-xs text-muted-foreground">{{ count($menuCategories) }} kategori</span>
                </div>
            </div>
            <div class="card bg-card p-4 gap-1 shadow-xs">
                <span class="text-xs font-medium text-muted-foreground">Tagihan Aktif ({{ $activeTicket['meja_id'] }})</span>
                <div class="font-heading text-xl sm:text-2xl font-bold text-primary truncate">
                    Rp {{ number_format($totalTagihan, 0, ',', '.') }}
                </div>
            </div>
        </section>

        <!-- FLOOR PLAN SECTION -->
        <div id="floorPlanSection" class="space-y-6">
            @php
                $tableAreas = [
                    [
                        'title' => 'Area Indoor AC (Lantai 1)',
                        'subtitle' => 'Area Bebas Asap Rokok',
                        'areaKey' => 'indoor',
                        'areaLabel' => 'Area Indoor AC',
                        'dotColor' => 'bg-primary',
                        'tables' => $indoorTables,
                        'emptyIcon' => 'fa-chair',
                        'emptyTitle' => 'Belum Ada Meja Indoor',
                        'emptyBtn' => 'Buka Meja Indoor',
                    ],
                    [
                        'title' => 'Area Outdoor Terrace & Garden',
                        'subtitle' => 'Smoking Area & Live Music',
                        'areaKey' => 'outdoor',
                        'areaLabel' => 'Area Outdoor Terrace',
                        'dotColor' => 'bg-emerald-600',
                        'tables' => $outdoorTables,
                        'emptyIcon' => 'fa-umbrella-beach',
                        'emptyTitle' => 'Belum Ada Meja Outdoor',
                        'emptyBtn' => 'Buka Meja Outdoor',
                    ],
                ];
            @endphp

            @foreach($tableAreas as $zone)
                <section class="space-y-3">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <span class="size-2.5 rounded-full {{ $zone['dotColor'] }}"></span>
                            <h2 class="font-heading font-bold text-sm sm:text-base text-foreground">
                                {{ $zone['title'] }}
                            </h2>
                            <span class="badge" data-variant="secondary">{{ count($zone['tables']) }} Meja</span>
                        </div>
                        <span class="hidden sm:inline text-xs text-muted-foreground">{{ $zone['subtitle'] }}</span>
                    </div>

                    @if(count($zone['tables']) > 0)
                        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3.5">
                            @foreach($zone['tables'] as $t)
                                @php
                                    $tId = $t['id'] ?? $t['label'] ?? $t['no'] ?? ('T-' . $loop->iteration);
                                    $tLabel = $t['label'] ?? $t['no'] ?? $tId;
                                    $tKursi = $t['kursi'] ?? $t['pax'] ?? '4 Kursi';
                                    $tGuest = trim((string)($t['guest'] ?? $t['tamu'] ?? ''));
                                    if ($tGuest === '-') { $tGuest = ''; }
                                    $tTotalNum = is_numeric($t['total'] ?? null)
                                        ? (int) $t['total']
                                        : (int) preg_replace('/\D+/', '', (string) ($t['total'] ?? '0'));
                                    $tTotal = 'Rp ' . number_format($tTotalNum, 0, ',', '.');
                                    $tStatus = strtolower((string) ($t['status'] ?? 'available'));
                                    $tBadgeText = $t['status_badge'] ?? $t['status_label'] ?? 'Siap Pakai';

                                    $statusStyle = match(true) {
                                        in_array($tStatus, ['occupied', 'terisi']) => [
                                            'accent' => 'border-l-amber-500',
                                            'badge' => 'bg-amber-100 text-amber-800 border-amber-200',
                                            'chip' => 'bg-amber-600 text-white',
                                            'info' => $t['info'] ?? 'Sedang Makan',
                                        ],
                                        $tStatus === 'billed' => [
                                            'accent' => 'border-l-blue-500',
                                            'badge' => 'bg-blue-100 text-blue-800 border-blue-200',
                                            'chip' => 'bg-blue-600 text-white',
                                            'info' => $t['info'] ?? 'Menunggu Pembayaran',
                                        ],
                                        in_array($tStatus, ['reserved', 'reservasi']) => [
                                            'accent' => 'border-l-violet-500',
                                            'badge' => 'bg-violet-100 text-violet-800 border-violet-200',
                                            'chip' => 'bg-violet-600 text-white',
                                            'info' => $t['info'] ?? 'Dipesan Khusus',
                                        ],
                                        default => [
                                            'accent' => 'border-l-emerald-500',
                                            'badge' => 'bg-emerald-100 text-emerald-800 border-emerald-200',
                                            'chip' => $zone['areaKey'] === 'indoor' ? 'bg-primary text-primary-foreground' : 'bg-stone-800 text-white',
                                            'info' => $t['info'] ?? 'Meja Bersih & Siap',
                                        ],
                                    };

                                    $isSelected = ($activeTicket['meja_id'] ?? '') === $tId || ($activeTicket['meja_id'] ?? '') === $tLabel;
                                    $searchKey = strtolower($tId . ' ' . $tLabel . ' ' . $tKursi . ' ' . $tGuest . ' ' . $tBadgeText);
                                @endphp

                                <button
                                    type="button"
                                    x-show="matchesSearch(@js($searchKey))"
                                    @click="selectTableForTicket(@js($tId), @js($zone['areaLabel']), @js($tKursi))"
                                    class="card bg-card p-4 gap-3 text-left border-l-4 {{ $statusStyle['accent'] }} transition-all hover:shadow-md cursor-pointer {{ $isSelected ? 'ring-2 ring-primary bg-primary/[0.03]' : 'hover:border-primary/60' }}"
                                >
                                    <div class="flex items-start justify-between gap-2">
                                        <div class="flex items-center gap-2.5 min-w-0">
                                            <div class="size-10 rounded-lg {{ $statusStyle['chip'] }} flex items-center justify-center font-heading font-bold text-sm shrink-0">
                                                {{ $tLabel }}
                                            </div>
                                            <div class="min-w-0">
                                                <div class="text-xs font-semibold text-foreground truncate">
                                                    {{ $tGuest !== '' ? $tGuest : $tKursi }}
                                                </div>
                                                <div class="text-xs text-muted-foreground truncate">
                                                    {{ $tGuest !== '' ? $tKursi : $statusStyle['info'] }}
                                                </div>
                                            </div>
                                        </div>
                                        <span class="badge border shrink-0 {{ $statusStyle['badge'] }}">
                                            {{ $tBadgeText }}
                                        </span>
                                    </div>

                                    <div class="pt-2.5 border-t border-border flex items-center justify-between text-xs">
                                        <span class="font-bold {{ $tTotalNum > 0 ? 'text-primary' : 'text-muted-foreground' }}">
                                            {{ $tTotal }}
                                        </span>
                                        <span class="inline-flex items-center gap-1 font-semibold {{ $isSelected ? 'text-primary' : 'text-muted-foreground' }}">
                                            <span>{{ $isSelected ? 'Tiket Aktif' : 'Pilih Meja' }}</span>
                                            <i class="fas {{ $isSelected ? 'fa-circle-check' : 'fa-arrow-right' }} text-[10px]"></i>
                                        </span>
                                    </div>
                                </button>
                            @endforeach
                        </div>
                    @else
                        <div class="card bg-card border border-dashed border-border p-5 flex-row items-center justify-between gap-4">
                            <div class="flex items-center gap-3.5 min-w-0">
                                <div class="size-11 rounded-xl bg-accent text-accent-foreground flex items-center justify-center text-base shrink-0">
                                    <i class="fas {{ $zone['emptyIcon'] }}"></i>
                                </div>
                                <div class="min-w-0">
                                    <h3 class="font-heading font-bold text-sm text-foreground">{{ $zone['emptyTitle'] }}</h3>
                                    <p class="text-xs text-muted-foreground mt-0.5">Tambahkan meja baru atau klik Muat Demo untuk mulai.</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                @click="openNewTable('{{ $zone['areaKey'] }}')"
                                class="btn shrink-0"
                                data-variant="outline"
                                data-size="sm"
                            >
                                <i class="fas fa-plus"></i>
                                <span>{{ $zone['emptyBtn'] }}</span>
                            </button>
                        </div>
                    @endif
                </section>
            @endforeach
        </div>

        <!-- MENU CATALOG SECTION -->
        <section id="katalogSection" class="space-y-4 pt-4 border-t border-border">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h2 class="font-heading font-bold text-base text-foreground">Katalog Menu &amp; Quick Add</h2>
                    <p class="text-xs text-muted-foreground">
                        Klik tombol <strong class="text-foreground">+</strong> untuk menambahkan item ke Meja
                        <strong class="text-primary">{{ $activeTicket['meja_id'] }}</strong>
                    </p>
                </div>

                @if(count($menuCategories) > 0)
                    <div class="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                        <button
                            type="button"
                            @click="selectedCategory = 'Semua'"
                            :data-variant="selectedCategory === 'Semua' ? 'primary' : 'outline'"
                            data-size="xs"
                            class="btn shrink-0"
                        >
                            Semua ({{ count($menuKatalog) }})
                        </button>
                        @foreach($menuCategories as $cat)
                            <button
                                type="button"
                                @click="selectedCategory = @js($cat)"
                                :data-variant="selectedCategory === @js($cat) ? 'primary' : 'outline'"
                                data-size="xs"
                                class="btn shrink-0"
                            >
                                {{ $cat }}
                            </button>
                        @endforeach
                    </div>
                @endif
            </div>

            @if(count($menuKatalog) > 0)
                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3.5">
                    @foreach($menuKatalog as $menu)
                        @php
                            $menuSearchText = strtolower(($menu['nama'] ?? '') . ' ' . ($menu['kategori'] ?? '') . ' ' . ($menu['deskripsi'] ?? '') . ' ' . ($menu['sku'] ?? ''));
                        @endphp
                        <article
                            x-show="(selectedCategory === 'Semua' || selectedCategory === @js($menu['kategori'] ?? '')) && matchesSearch(@js($menuSearchText))"
                            class="card bg-card p-0 gap-0 overflow-hidden shadow-xs hover:shadow-md transition-shadow group flex flex-col justify-between"
                        >
                            <div class="relative h-32 w-full overflow-hidden bg-muted">
                                <img
                                    src="{{ $menu['img'] ?? 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80' }}"
                                    alt="{{ $menu['nama'] }}"
                                    loading="lazy"
                                    onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 240%22><rect width=%22400%22 height=%22240%22 fill=%22%23f5f5f4%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%2378716c%22 font-family=%22sans-serif%22 font-size=%2218%22>RestoHub</text></svg>';"
                                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                >
                                <span class="badge absolute top-2.5 left-2.5 {{ $menu['badge_color'] ?? 'bg-emerald-600 text-white' }} shadow-xs">
                                    {{ $menu['badge'] ?? 'Tersedia' }}
                                </span>
                            </div>

                            <div class="p-3.5 flex-1 flex flex-col justify-between gap-3">
                                <div class="space-y-1">
                                    <div class="text-[11px] font-semibold uppercase tracking-wide text-primary">
                                        {{ $menu['kategori'] }}
                                    </div>
                                    <h3 class="font-heading font-bold text-sm text-foreground line-clamp-1">
                                        {{ $menu['nama'] }}
                                    </h3>
                                    @if(!empty($menu['deskripsi']))
                                        <p class="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                                            {{ $menu['deskripsi'] }}
                                        </p>
                                    @endif
                                </div>

                                <div class="pt-2.5 border-t border-border flex items-center justify-between gap-2">
                                    <div class="font-heading font-bold text-sm text-foreground">
                                        Rp {{ number_format($menu['harga'], 0, ',', '.') }}
                                    </div>
                                    <form action="{{ route('resto.order.item.add') }}" method="POST">
                                        @csrf
                                        <input type="hidden" name="menu_id" value="{{ $menu['id'] }}">
                                        <input type="hidden" name="nama" value="{{ $menu['nama'] }}">
                                        <input type="hidden" name="harga" value="{{ $menu['harga'] }}">
                                        <button
                                            type="submit"
                                            class="btn"
                                            data-variant="primary"
                                            data-size="icon-sm"
                                            title="Tambah {{ $menu['nama'] }} ke tiket"
                                            aria-label="Tambah {{ $menu['nama'] }} ke tiket"
                                        >
                                            <i class="fas fa-plus"></i>
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </article>
                    @endforeach
                </div>
            @else
                <div class="card bg-card border border-dashed border-border p-5 flex-row items-center justify-between gap-4">
                    <div class="flex items-center gap-3.5 min-w-0">
                        <div class="size-11 rounded-xl bg-accent text-accent-foreground flex items-center justify-center text-base shrink-0">
                            <i class="fas fa-book-open"></i>
                        </div>
                        <div>
                            <h3 class="font-heading font-bold text-sm text-foreground">Katalog Menu Masih Kosong</h3>
                            <p class="text-xs text-muted-foreground mt-0.5">Daftarkan menu makanan/minuman atau klik Muat Demo di atas.</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        @click="modalNewMenu = true"
                        class="btn shrink-0"
                        data-variant="primary"
                        data-size="sm"
                    >
                        <i class="fas fa-plus"></i>
                        <span>Daftarkan Menu</span>
                    </button>
                </div>
            @endif
        </section>

    </main>

    <!-- RIGHT PANEL: ACTIVE ORDER TICKET -->
    <aside
        :class="ticketOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'"
        class="w-full sm:w-[360px] xl:w-[384px] bg-card border-l border-border flex flex-col shrink-0 z-50 fixed inset-y-0 right-0 lg:static transition-transform duration-200 shadow-2xl lg:shadow-none"
    >
        <!-- Ticket Header -->
        <div class="p-4 border-b border-border flex items-center justify-between gap-3 shrink-0">
            <div class="flex items-center gap-3 min-w-0">
                <div class="size-11 rounded-xl bg-primary text-primary-foreground flex flex-col items-center justify-center font-heading font-bold shrink-0 shadow-xs">
                    <span class="text-[10px] opacity-80 leading-none">Meja</span>
                    <span class="text-sm leading-tight">{{ $activeTicket['meja_id'] }}</span>
                </div>
                <div class="min-w-0">
                    <div class="flex items-center gap-2">
                        <h3 class="font-heading font-bold text-sm text-foreground truncate">{{ $activeTicket['area'] }}</h3>
                        <span class="badge shrink-0" data-variant="secondary">{{ $activeTicket['pax'] }} Pax</span>
                    </div>
                    <div class="text-xs text-muted-foreground mt-0.5">
                        Tiket {{ $activeTicket['tiket_no'] }} &bull; {{ $activeTicket['waktu_buat'] }}
                    </div>
                </div>
            </div>

            <button
                type="button"
                @click="ticketOpen = false"
                class="lg:hidden btn"
                data-variant="ghost"
                data-size="icon-sm"
                aria-label="Tutup panel tiket"
            >
                <i class="fas fa-xmark"></i>
            </button>
        </div>

        <!-- Order Items Scrollable List -->
        <div class="flex-1 p-4 overflow-y-auto space-y-3">
            @if(!empty($activeTicket['catatan_dapur']))
                <div class="rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs text-amber-900 flex items-start gap-2">
                    <i class="fas fa-note-sticky text-amber-600 mt-0.5 shrink-0"></i>
                    <div>
                        <span class="font-semibold">Catatan Dapur:</span>
                        <span>{{ $activeTicket['catatan_dapur'] }}</span>
                    </div>
                </div>
            @endif

            @forelse($activeTicket['items'] as $item)
                <div class="p-3 rounded-xl border border-border bg-background/60 flex items-start justify-between gap-3">
                    <div class="min-w-0 space-y-1">
                        <div class="font-semibold text-xs text-foreground leading-snug">
                            {{ $item['nama'] }}
                        </div>
                        @if(!empty($item['catatan']))
                            <div class="text-[11px] text-muted-foreground leading-snug">
                                {{ $item['catatan'] }}
                            </div>
                        @endif
                        <div class="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                            <i class="fas fa-circle-check text-[10px]"></i>
                            <span>{{ $item['status'] ?? 'Pesanan Aktif' }}</span>
                        </div>
                    </div>

                    <div class="flex flex-col items-end gap-2 shrink-0">
                        <div class="font-heading font-bold text-xs text-foreground">
                            Rp {{ number_format($item['harga'] * $item['qty'], 0, ',', '.') }}
                        </div>
                        <!-- Proper - / + Quantity Stepper -->
                        <div class="inline-flex items-center rounded-lg border border-border bg-card overflow-hidden">
                            <form action="{{ route('resto.order.item.remove') }}" method="POST">
                                @csrf
                                <input type="hidden" name="item_id" value="{{ $item['id'] }}">
                                <button
                                    type="submit"
                                    class="size-7 flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-muted transition cursor-pointer"
                                    title="{{ $item['qty'] > 1 ? 'Kurangi jumlah' : 'Hapus item' }}"
                                    aria-label="{{ $item['qty'] > 1 ? 'Kurangi jumlah' : 'Hapus item' }}"
                                >
                                    <i class="fas {{ $item['qty'] > 1 ? 'fa-minus' : 'fa-trash-can' }} text-[10px]"></i>
                                </button>
                            </form>
                            <span class="px-2 text-xs font-bold text-foreground min-w-6 text-center">
                                {{ $item['qty'] }}
                            </span>
                            <form action="{{ route('resto.order.item.add') }}" method="POST">
                                @csrf
                                <input type="hidden" name="menu_id" value="{{ $item['menu_id'] ?? $item['id'] }}">
                                <input type="hidden" name="nama" value="{{ $item['nama'] }}">
                                <input type="hidden" name="harga" value="{{ $item['harga'] }}">
                                <button
                                    type="submit"
                                    class="size-7 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-muted transition cursor-pointer"
                                    title="Tambah jumlah"
                                    aria-label="Tambah jumlah"
                                >
                                    <i class="fas fa-plus text-[10px]"></i>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            @empty
                <div class="py-12 text-center flex flex-col items-center justify-center">
                    <div class="size-12 rounded-2xl bg-muted text-muted-foreground flex items-center justify-center text-lg mb-3">
                        <i class="fas fa-receipt"></i>
                    </div>
                    <div class="text-sm font-semibold text-foreground">Tiket Masih Kosong</div>
                    <p class="text-xs text-muted-foreground mt-1 max-w-[220px]">
                        Pilih menu dari katalog di sebelah kiri untuk menambahkan pesanan ke meja ini.
                    </p>
                </div>
            @endforelse
        </div>

        <!-- Kitchen Notes & Fire KDS Strip -->
        <div class="px-4 py-2.5 border-t border-border bg-muted/40 grid grid-cols-2 gap-2 shrink-0">
            <button
                type="button"
                @click="modalCatatan = true"
                class="btn w-full"
                data-variant="outline"
                data-size="sm"
            >
                <i class="far fa-comment-dots"></i>
                <span>Catatan Dapur</span>
            </button>
            <form action="{{ route('resto.order.kds') }}" method="POST">
                @csrf
                <button
                    type="submit"
                    {{ empty($activeTicket['items']) ? 'disabled' : '' }}
                    class="btn w-full bg-amber-600 hover:bg-amber-700 text-white border-transparent"
                    data-size="sm"
                >
                    <i class="fas fa-fire"></i>
                    <span>Fire KDS</span>
                </button>
            </form>
        </div>

        <!-- Loyalty & Totals Breakdown -->
        <div class="p-4 border-t border-border bg-card space-y-2 text-xs shrink-0">
            <div class="flex items-center justify-between">
                <span class="text-muted-foreground">Subtotal ({{ $totalPorsi }} Porsi)</span>
                <span class="font-semibold text-foreground">Rp {{ number_format($subtotal, 0, ',', '.') }}</span>
            </div>

            <!-- Wired Member Loyalty Toggle -->
            <form action="{{ route('resto.order.discount') }}" method="POST" class="flex items-center justify-between py-1">
                @csrf
                <span class="text-muted-foreground flex items-center gap-1.5">
                    <i class="fas fa-award text-amber-600"></i>
                    <span>Tukar Poin Member</span>
                </span>
                <button
                    type="submit"
                    class="btn"
                    data-variant="{{ !empty($activeTicket['tukar_poin']) ? 'primary' : 'outline' }}"
                    data-size="xs"
                >
                    {{ !empty($activeTicket['tukar_poin']) ? 'Aktif (-Rp 25rb)' : 'Pakai Poin' }}
                </button>
            </form>

            @if($diskonPoin > 0)
                <div class="flex items-center justify-between text-emerald-700 font-medium">
                    <span>Diskon Member Loyalty</span>
                    <span>-Rp {{ number_format($diskonPoin, 0, ',', '.') }}</span>
                </div>
            @endif

            <div class="flex items-center justify-between text-muted-foreground">
                <span>Service Charge (5%)</span>
                <span>Rp {{ number_format($serviceCharge, 0, ',', '.') }}</span>
            </div>

            <div class="flex items-center justify-between text-muted-foreground">
                <span>Pajak Restoran PB1 (10%)</span>
                <span>Rp {{ number_format($pb1, 0, ',', '.') }}</span>
            </div>

            <div class="pt-2.5 mt-1 border-t border-border flex items-baseline justify-between">
                <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Tagihan</span>
                <span class="font-heading font-bold text-2xl text-primary">
                    Rp {{ number_format($totalTagihan, 0, ',', '.') }}
                </span>
            </div>
        </div>

        <!-- Payment Method Selector (Stateful Active Highlight) -->
        <div class="px-4 py-3 border-t border-border bg-muted/40 space-y-2 shrink-0">
            <div class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Metode Bayar Kasir
            </div>
            <div class="grid grid-cols-3 gap-2">
                @php
                    $paymentMethods = [
                        ['label' => 'QRIS', 'icon' => 'fas fa-qrcode'],
                        ['label' => 'EDC BCA', 'icon' => 'far fa-credit-card'],
                        ['label' => 'Tunai Pas', 'icon' => 'fas fa-money-bill-wave'],
                    ];
                @endphp
                @foreach($paymentMethods as $pm)
                    <button
                        type="button"
                        @click="paymentMethod = @js($pm['label'])"
                        :class="paymentMethod === @js($pm['label'])
                            ? 'border-primary bg-primary/10 text-primary ring-2 ring-primary/25'
                            : 'border-border bg-card text-foreground hover:bg-muted'"
                        class="p-2 rounded-lg border text-center text-xs font-semibold transition flex flex-col items-center gap-1 cursor-pointer"
                    >
                        <i class="{{ $pm['icon'] }} text-sm"></i>
                        <span>{{ $pm['label'] }}</span>
                    </button>
                @endforeach
            </div>
        </div>

        <!-- Checkout CTA -->
        <div class="p-4 border-t border-border bg-card shrink-0">
            <form action="{{ route('resto.order.pay') }}" method="POST">
                @csrf
                <input type="hidden" name="metode" :value="paymentMethod">
                <input type="hidden" name="nominal" value="{{ $totalTagihan }}">
                <button
                    type="submit"
                    {{ $totalTagihan <= 0 ? 'disabled' : '' }}
                    class="btn w-full h-11 justify-between px-4 rounded-xl font-heading font-bold text-sm shadow-sm"
                    data-variant="primary"
                >
                    <span class="flex items-center gap-2">
                        <i class="fas fa-cash-register"></i>
                        <span>Bayar (<span x-text="paymentMethod"></span>)</span>
                    </span>
                    <span class="flex items-center gap-2">
                        <span>Rp {{ number_format($totalTagihan, 0, ',', '.') }}</span>
                        <span class="px-1.5 py-0.5 rounded bg-white/20 text-[10px] font-bold">F8</span>
                    </span>
                </button>
            </form>
        </div>
    </aside>

    <!-- Hidden Form for Table Selection -->
    <form x-ref="selectTableForm" action="{{ route('resto.table.select') }}" method="POST" class="hidden">
        @csrf
        <input type="hidden" name="table_id" x-ref="selTableId">
        <input type="hidden" name="area" x-ref="selArea">
        <input type="hidden" name="pax" x-ref="selPax">
    </form>

    <!-- MODAL: Buka Meja Baru -->
    <div
        x-show="modalNewTable"
        x-cloak
        x-transition.opacity
        @click.self="modalNewTable = false"
        class="fixed inset-0 z-[70] bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
        <div @click.stop class="card bg-card w-full max-w-md p-6 gap-4 shadow-xl">
            <div class="flex items-center justify-between pb-3 border-b border-border">
                <h4 class="font-heading font-bold text-base text-foreground">Buka / Daftarkan Meja Baru</h4>
                <button type="button" @click="modalNewTable = false" class="btn" data-variant="ghost" data-size="icon-sm" aria-label="Tutup">
                    <i class="fas fa-xmark"></i>
                </button>
            </div>
            <form action="{{ route('resto.table.create') }}" method="POST" class="space-y-3.5">
                @csrf
                <div class="space-y-1.5">
                    <label class="label text-xs">Nomor / Kode Meja</label>
                    <input type="text" name="label" required placeholder="Contoh: T-01, O-01, VIP-1" class="input">
                </div>
                <div class="space-y-1.5">
                    <label class="label text-xs">Area Restoran</label>
                    <select name="area" x-model="newTableArea" class="select w-full">
                        <option value="indoor">Area Indoor AC (Lantai 1)</option>
                        <option value="outdoor">Area Outdoor Terrace &amp; Garden</option>
                    </select>
                </div>
                <div class="space-y-1.5">
                    <label class="label text-xs">Kapasitas Kursi</label>
                    <input type="text" name="kursi" required placeholder="Contoh: 4 Kursi • Meja Keluarga" class="input">
                </div>
                <div class="space-y-1.5">
                    <label class="label text-xs">Nama Tamu (Opsional)</label>
                    <input type="text" name="guest" placeholder="Nama Tamu / Pelanggan" class="input">
                </div>
                <div class="flex justify-end gap-2 pt-2">
                    <button type="button" @click="modalNewTable = false" class="btn" data-variant="ghost" data-size="sm">Batal</button>
                    <button type="submit" class="btn" data-variant="primary" data-size="sm">Simpan Meja</button>
                </div>
            </form>
        </div>
    </div>

    <!-- MODAL: Tambah Menu Baru -->
    <div
        x-show="modalNewMenu"
        x-cloak
        x-transition.opacity
        @click.self="modalNewMenu = false"
        class="fixed inset-0 z-[70] bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
        <div @click.stop class="card bg-card w-full max-w-md p-6 gap-4 shadow-xl">
            <div class="flex items-center justify-between pb-3 border-b border-border">
                <h4 class="font-heading font-bold text-base text-foreground">Tambah Menu ke Katalog</h4>
                <button type="button" @click="modalNewMenu = false" class="btn" data-variant="ghost" data-size="icon-sm" aria-label="Tutup">
                    <i class="fas fa-xmark"></i>
                </button>
            </div>
            <form action="{{ route('resto.menu.create') }}" method="POST" class="space-y-3.5">
                @csrf
                <div class="space-y-1.5">
                    <label class="label text-xs">Nama Menu</label>
                    <input type="text" name="nama" required placeholder="Contoh: Wagyu Ribeye Steak 200g" class="input">
                </div>
                <div class="space-y-1.5">
                    <label class="label text-xs">Kategori Menu</label>
                    <select name="kategori" class="select w-full">
                        <option value="Main Course">Main Course</option>
                        <option value="Pasta & Pizza">Pasta &amp; Pizza</option>
                        <option value="Signature Coffee">Signature Coffee</option>
                        <option value="Snack & Bites">Snack &amp; Bites</option>
                        <option value="Beverages">Beverages</option>
                    </select>
                </div>
                <div class="space-y-1.5">
                    <label class="label text-xs">Harga Satuan (Rp)</label>
                    <input type="number" name="harga" required placeholder="Contoh: 85000" class="input">
                </div>
                <div class="space-y-1.5">
                    <label class="label text-xs">Deskripsi Singkat</label>
                    <input type="text" name="deskripsi" placeholder="Contoh: Creamy fettuccine, beef &amp; parmesan" class="input">
                </div>
                <div class="space-y-1.5">
                    <label class="label text-xs">Badge Ketersediaan</label>
                    <input type="text" name="badge" value="Tersedia" placeholder="Contoh: Tersedia, Sisa 6, Favorit" class="input">
                </div>
                <div class="flex justify-end gap-2 pt-2">
                    <button type="button" @click="modalNewMenu = false" class="btn" data-variant="ghost" data-size="sm">Batal</button>
                    <button type="submit" class="btn" data-variant="primary" data-size="sm">Simpan Menu</button>
                </div>
            </form>
        </div>
    </div>

    <!-- MODAL: Catatan Dapur -->
    <div
        x-show="modalCatatan"
        x-cloak
        x-transition.opacity
        @click.self="modalCatatan = false"
        class="fixed inset-0 z-[70] bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
        <div @click.stop class="card bg-card w-full max-w-md p-6 gap-4 shadow-xl">
            <div class="flex items-center justify-between pb-3 border-b border-border">
                <h4 class="font-heading font-bold text-base text-foreground">Catatan Khusus Dapur / Bar</h4>
                <button type="button" @click="modalCatatan = false" class="btn" data-variant="ghost" data-size="icon-sm" aria-label="Tutup">
                    <i class="fas fa-xmark"></i>
                </button>
            </div>
            <form action="{{ route('resto.order.catatan') }}" method="POST" class="space-y-4">
                @csrf
                <div class="space-y-1.5">
                    <label class="label text-xs">Catatan Tambahan untuk Koki</label>
                    <textarea name="catatan" rows="3" placeholder="Contoh: Pisahkan sambal, tidak pakai MSG, alergi kacang..." class="textarea w-full">{{ $activeTicket['catatan_dapur'] ?? '' }}</textarea>
                </div>
                <div class="flex justify-end gap-2">
                    <button type="button" @click="modalCatatan = false" class="btn" data-variant="ghost" data-size="sm">Batal</button>
                    <button type="submit" class="btn" data-variant="primary" data-size="sm">Simpan Catatan</button>
                </div>
            </form>
        </div>
    </div>
</div>
@endsection

@push('scripts')
<script>
    function restoPos({ initialServiceMode, initialCategory, initialPaymentMethod }) {
        return {
            serviceMode: initialServiceMode,
            selectedCategory: initialCategory,
            paymentMethod: initialPaymentMethod,
            searchQuery: '',
            modalNewTable: false,
            newTableArea: 'indoor',
            modalNewMenu: false,
            modalCatatan: false,

            matchesSearch(haystack) {
                if (!this.searchQuery) return true;
                return String(haystack || '').includes(this.searchQuery.toLowerCase());
            },

            openNewTable(area = 'indoor') {
                this.newTableArea = area;
                this.modalNewTable = true;
            },

            closePosModals() {
                this.modalNewTable = false;
                this.modalNewMenu = false;
                this.modalCatatan = false;
            },

            selectTableForTicket(tableId, area, kursi) {
                this.$refs.selTableId.value = tableId;
                this.$refs.selArea.value = area;
                this.$refs.selPax.value = kursi;
                this.$refs.selectTableForm.submit();
            },

            handlePosShortcuts(e) {
                if (e.key === 'F2') {
                    e.preventDefault();
                    this.$refs.searchInput?.focus();
                }
                if (e.key === 'F8') {
                    e.preventDefault();
                    const payBtn = document.querySelector('form[action="{{ route('resto.order.pay') }}"] button[type="submit"]');
                    if (payBtn && !payBtn.disabled) payBtn.click();
                }
            },
        };
    }
</script>
@endpush
