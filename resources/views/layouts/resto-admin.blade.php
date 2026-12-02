<!DOCTYPE html>
<html lang="id" data-theme="resto">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'RestoHub OS — Culinary Operations & POS')</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

    @vite(['resources/css/app.css', 'resources/js/blade.js'])
    @stack('head')
</head>
<body
    x-data="restoShell({
        initialSuccess: @js(session('success')),
        initialInfo: @js(session('info')),
        initialError: @js(session('error'))
    })"
    @keydown.escape.window="closeAllShellOverlays()"
    class="bg-background text-foreground font-sans antialiased min-h-screen flex flex-col selection:bg-primary selection:text-primary-foreground"
>
    <!-- Auto-Dismissing Toast Stack -->
    <div
        aria-live="polite"
        class="fixed top-4 right-4 z-[80] flex flex-col gap-2 w-full max-w-sm px-4 sm:px-0 pointer-events-none"
    >
        <template x-for="toast in toasts" :key="toast.id">
            <div
                x-show="toast.visible"
                x-transition:enter="transition ease-out duration-200"
                x-transition:enter-start="opacity-0 translate-y-2 scale-95"
                x-transition:enter-end="opacity-100 translate-y-0 scale-100"
                x-transition:leave="transition ease-in duration-150"
                x-transition:leave-start="opacity-100 translate-y-0"
                x-transition:leave-end="opacity-0 translate-y-1"
                :class="{
                    'bg-emerald-700 text-white border-emerald-600': toast.type === 'success',
                    'bg-rose-700 text-white border-rose-600': toast.type === 'error',
                    'bg-stone-900 text-white border-stone-800': toast.type !== 'success' && toast.type !== 'error'
                }"
                class="pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl border shadow-lg text-xs font-medium"
            >
                <i
                    class="fas mt-0.5 text-sm shrink-0"
                    :class="{
                        'fa-circle-check text-emerald-200': toast.type === 'success',
                        'fa-circle-exclamation text-rose-200': toast.type === 'error',
                        'fa-circle-info text-amber-300': toast.type !== 'success' && toast.type !== 'error'
                    }"
                ></i>
                <span class="flex-1 leading-relaxed" x-text="toast.message"></span>
                <button
                    type="button"
                    @click="dismissToast(toast.id)"
                    aria-label="Tutup notifikasi"
                    class="text-white/70 hover:text-white transition p-0.5 -mr-1"
                >
                    <i class="fas fa-xmark text-xs"></i>
                </button>
            </div>
        </template>
    </div>

    <!-- Mobile Backdrop Overlays -->
    <div
        x-show="sidebarOpen"
        x-cloak
        x-transition.opacity
        @click="sidebarOpen = false"
        class="fixed inset-0 bg-stone-950/50 backdrop-blur-xs z-40 lg:hidden"
    ></div>
    <div
        x-show="ticketOpen"
        x-cloak
        x-transition.opacity
        @click="ticketOpen = false"
        class="fixed inset-0 bg-stone-950/50 backdrop-blur-xs z-40 lg:hidden"
    ></div>

    <!-- Main 3-Pane / 2-Pane Shell -->
    <div class="flex h-screen overflow-hidden w-full relative">
        <!-- Sidebar -->
        <aside
            :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
            class="w-64 bg-card border-r border-border flex flex-col shrink-0 select-none z-50 fixed inset-y-0 left-0 lg:static transition-transform duration-200 shadow-xl lg:shadow-none"
        >
            <!-- Brand Header -->
            <div class="h-14 px-4 border-b border-border flex items-center justify-between shrink-0">
                <a href="{{ route('resto.dashboard') }}" class="flex items-center gap-2.5 group">
                    <div class="size-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-sm shadow-xs">
                        <i class="fas fa-utensils"></i>
                    </div>
                    <div>
                        <div class="font-heading font-bold text-base tracking-tight text-foreground leading-none">
                            RestoHub
                        </div>
                        <div class="text-[11px] font-medium text-muted-foreground mt-0.5">
                            Culinary OS
                        </div>
                    </div>
                </a>
                <button
                    type="button"
                    @click="sidebarOpen = false"
                    class="lg:hidden btn"
                    data-variant="ghost"
                    data-size="icon-sm"
                    aria-label="Tutup menu"
                >
                    <i class="fas fa-xmark"></i>
                </button>
            </div>

            <!-- Shift Status -->
            <div class="px-4 py-3 border-b border-border bg-muted/50">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="size-2 rounded-full bg-emerald-500 shrink-0"></span>
                        <span class="text-xs font-semibold text-foreground truncate">
                            {{ $shiftInfo['shift_name'] ?? 'Shift Pagi 08:00 – 16:00' }}
                        </span>
                    </div>
                    <span class="badge bg-emerald-100 text-emerald-800 border-emerald-200 shrink-0">
                        {{ $shiftInfo['status'] ?? 'Aktif' }}
                    </span>
                </div>
            </div>

            <!-- Navigation -->
            <nav class="flex-1 p-3 space-y-1 overflow-y-auto">
                @php
                    $navItems = [
                        ['route' => 'resto.dashboard', 'icon' => 'fa-cash-register', 'label' => 'Kasir & Order Meja'],
                        ['route' => 'resto.kds', 'icon' => 'fa-fire-burner', 'label' => 'Kitchen Display'],
                        ['route' => 'resto.inventaris', 'icon' => 'fa-boxes-stacked', 'label' => 'Inventaris & Resep'],
                        ['route' => 'resto.member', 'icon' => 'fa-address-book', 'label' => 'Reservasi & Member'],
                        ['route' => 'resto.marketing', 'icon' => 'fab fa-whatsapp', 'label' => 'WhatsApp Marketing', 'raw_icon' => true],
                        ['route' => 'resto.laporan', 'icon' => 'fa-chart-pie', 'label' => 'Laporan & Pengaturan'],
                    ];
                @endphp

                @foreach($navItems as $nav)
                    @php
                        $isActive = request()->routeIs($nav['route']);
                        $iconClass = !empty($nav['raw_icon']) ? $nav['icon'] : 'fas ' . $nav['icon'];
                    @endphp
                    <a
                        href="{{ route($nav['route']) }}"
                        class="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-colors {{ $isActive ? 'bg-primary text-primary-foreground shadow-xs' : 'text-muted-foreground hover:bg-muted hover:text-foreground' }}"
                    >
                        <i class="{{ $iconClass }} w-4 text-center text-sm {{ $isActive ? 'text-primary-foreground' : 'text-muted-foreground' }}"></i>
                        <span>{{ $nav['label'] }}</span>
                    </a>
                @endforeach
            </nav>

            <!-- Cloud Sync Status -->
            <div class="p-3 border-t border-border bg-muted/40">
                <div class="flex items-center justify-between text-xs">
                    <div class="flex items-center gap-2 font-medium text-foreground">
                        <i class="fas fa-cloud text-muted-foreground"></i>
                        <span>Live Cloud Sync</span>
                    </div>
                    <span class="badge bg-emerald-100 text-emerald-800 border-emerald-200">
                        Online
                    </span>
                </div>
                <p class="text-[11px] text-muted-foreground mt-1">
                    Auto backup &bull; Sinkronisasi POS &amp; KDS
                </p>
            </div>

            <!-- Reset & Logout -->
            <div class="p-3 border-t border-border flex items-center justify-between gap-2">
                <a
                    href="{{ route('resto.reset') }}"
                    onclick="return confirm('Kosongkan kembali semua data RestoHub?')"
                    class="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                    <i class="fas fa-rotate-left"></i>
                    <span>Reset Data</span>
                </a>
                <form action="{{ route('logout') }}" method="POST">
                    @csrf
                    <button
                        type="submit"
                        class="inline-flex items-center gap-1.5 text-xs font-semibold text-destructive hover:underline cursor-pointer"
                    >
                        <i class="fas fa-arrow-right-from-bracket"></i>
                        <span>Keluar</span>
                    </button>
                </form>
            </div>
        </aside>

        <!-- Main Workspace -->
        <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
            <!-- Unified Single-Row Top Header -->
            <header class="h-14 bg-card/95 backdrop-blur-sm border-b border-border px-4 sm:px-6 shrink-0 flex items-center justify-between gap-3 z-30">
                <div class="flex items-center gap-2.5 min-w-0">
                    <button
                        type="button"
                        @click="sidebarOpen = true"
                        class="lg:hidden btn"
                        data-variant="outline"
                        data-size="icon-sm"
                        aria-label="Buka menu navigasi"
                    >
                        <i class="fas fa-bars"></i>
                    </button>

                    <!-- Branch Switcher Button -->
                    <button
                        type="button"
                        @click="branchModalOpen = true"
                        class="btn max-w-[200px] sm:max-w-xs"
                        data-variant="outline"
                        data-size="sm"
                    >
                        <i class="fas fa-store text-primary shrink-0"></i>
                        <span class="truncate">{{ $currentBranch ?? 'RestoHub Bistro' }}</span>
                        <i class="fas fa-chevron-down text-[10px] text-muted-foreground shrink-0"></i>
                    </button>

                    <!-- Compact Shift & Cash Summary -->
                    <div class="hidden xl:flex items-center gap-2 text-xs text-muted-foreground pl-2 border-l border-border">
                        <span class="font-medium text-foreground">{{ $shiftInfo['shift_kode'] ?? 'SHIFT 01' }}</span>
                        <span>&bull;</span>
                        <span>Kasir: <strong class="text-foreground font-semibold">{{ $shiftInfo['kasir'] ?? ($user->name ?? 'Kasir') }}</strong></span>
                        <span>&bull;</span>
                        <span>Kas Awal: <strong class="text-foreground font-semibold">Rp {{ number_format($shiftInfo['kas_awal'] ?? 0, 0, ',', '.') }}</strong></span>
                    </div>
                </div>

                <div class="flex items-center gap-2 sm:gap-3 shrink-0">
                    <span class="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <span class="size-2 rounded-full bg-emerald-500"></span>
                        Sync Kitchen
                    </span>

                    @yield('topbar_right')

                    <button
                        type="button"
                        @click="addToast('Semua sistem operasional berjalan normal.', 'info')"
                        class="btn hidden sm:inline-flex"
                        data-variant="outline"
                        data-size="icon-sm"
                        aria-label="Notifikasi sistem"
                    >
                        <i class="far fa-bell"></i>
                    </button>

                    <div class="flex items-center gap-2.5 pl-2 sm:pl-3 border-l border-border">
                        <div class="size-8 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center">
                            {{ strtoupper(substr($user->name ?? 'RM', 0, 2)) }}
                        </div>
                        <div class="hidden sm:block text-left leading-tight">
                            <div class="text-xs font-semibold text-foreground">{{ $user->name ?? 'Resto Manager' }}</div>
                            <div class="text-[11px] text-muted-foreground">Store Manager</div>
                        </div>
                    </div>
                </div>
            </header>

            <!-- Scrollable Body + Optional Right Panel -->
            <div class="flex-1 flex min-h-0 overflow-hidden">
                @yield('content')
            </div>
        </div>
    </div>

    <!-- Branch Switcher Modal -->
    @if(!empty($branches))
    <div
        x-show="branchModalOpen"
        x-cloak
        x-transition.opacity
        @click.self="branchModalOpen = false"
        class="fixed inset-0 z-[70] bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
        <div
            @click.stop
            class="card bg-card w-full max-w-sm p-5 gap-4 shadow-xl"
        >
            <div class="flex items-center justify-between pb-3 border-b border-border">
                <div>
                    <h4 class="font-heading font-bold text-base text-foreground">Pilih Cabang Restoran</h4>
                    <p class="text-xs text-muted-foreground mt-0.5">Ubah outlet aktif operasional POS &amp; KDS</p>
                </div>
                <button
                    type="button"
                    @click="branchModalOpen = false"
                    class="btn"
                    data-variant="ghost"
                    data-size="icon-sm"
                    aria-label="Tutup"
                >
                    <i class="fas fa-xmark"></i>
                </button>
            </div>
            <div class="space-y-2">
                @foreach($branches as $b)
                    <form action="{{ route('resto.branch.switch') }}" method="POST">
                        @csrf
                        <input type="hidden" name="branch" value="{{ $b }}">
                        <button
                            type="submit"
                            class="w-full p-3 rounded-xl border text-left text-xs font-semibold transition flex items-center justify-between gap-2 cursor-pointer {{ ($currentBranch ?? '') === $b ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:bg-muted text-foreground' }}"
                        >
                            <span>{{ $b }}</span>
                            @if(($currentBranch ?? '') === $b)
                                <i class="fas fa-check text-xs shrink-0"></i>
                            @endif
                        </button>
                    </form>
                @endforeach
            </div>
        </div>
    </div>
    @endif

    @yield('modals')

    <script>
        function restoShell({ initialSuccess = null, initialInfo = null, initialError = null }) {
            return {
                sidebarOpen: false,
                ticketOpen: false,
                branchModalOpen: false,
                toasts: [],
                toastCounter: 0,

                init() {
                    window.restoToast = (message, type = 'info') => this.addToast(message, type);
                    if (initialSuccess) this.addToast(initialSuccess, 'success');
                    if (initialInfo) this.addToast(initialInfo, 'info');
                    if (initialError) this.addToast(initialError, 'error');
                },

                addToast(message, type = 'info') {
                    const id = ++this.toastCounter;
                    this.toasts.push({ id, message, type, visible: true });
                    setTimeout(() => this.dismissToast(id), 4000);
                },

                dismissToast(id) {
                    const item = this.toasts.find((t) => t.id === id);
                    if (item) {
                        item.visible = false;
                        setTimeout(() => {
                            this.toasts = this.toasts.filter((t) => t.id !== id);
                        }, 200);
                    }
                },

                closeAllShellOverlays() {
                    this.sidebarOpen = false;
                    this.ticketOpen = false;
                    this.branchModalOpen = false;
                    window.dispatchEvent(new CustomEvent('resto-close-modals'));
                },
            };
        }
    </script>
    @stack('scripts')
</body>
</html>
