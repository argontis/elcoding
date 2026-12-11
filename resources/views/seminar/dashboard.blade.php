@extends('seminar.layout')

@section('title', 'Dashboard Peserta Seminar - elc.my.id')

@section('content')
<div class="space-y-8">
    <!-- Welcome Banner -->
    <div class="relative bg-gradient-to-r from-emerald-900/60 via-teal-900/50 to-slate-800/80 border border-emerald-500/20 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-xl overflow-hidden">
        <div class="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div>
                <div class="flex flex-wrap items-center gap-2 mb-3">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30">
                        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Peserta Seminar Terdaftar
                    </span>
                    @if($profile->payment_proof_path)
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 text-blue-200 text-xs font-semibold rounded-full border border-blue-400/30">
                            <i class="fas fa-receipt text-blue-300"></i> Bukti Pembayaran Terunggah
                        </span>
                    @elseif((int) ($profile->category?->price ?? 0) <= 0)
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-200 text-xs font-semibold rounded-full border border-emerald-400/30">
                            <i class="fas fa-ticket-alt text-emerald-300"></i> Event Gratis
                        </span>
                    @endif
                </div>
                <h1 class="text-2xl sm:text-3xl font-extrabold text-white">Halo, {{ auth()->user()->name }}! 👋</h1>
                <p class="text-slate-300 text-xs sm:text-sm mt-2 max-w-2xl">
                    Terima kasih telah mendaftar sebagai peserta seminar / event bersama Elcoding. Data kepesertaan Anda sudah kami simpan dengan aman.
                </p>

                <div class="flex flex-wrap items-center gap-3 text-xs text-slate-300 mt-4">
                    <div class="flex items-center gap-1.5 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700/50">
                        <i class="fas fa-tags text-emerald-400"></i>
                        <span>Event / Seminar: <strong>{{ $profile->category->name ?? 'Umum' }}</strong></span>
                    </div>
                    @if($profile->category?->event_date || $profile->category?->event_time)
                        <div class="flex items-center gap-1.5 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700/50">
                            <i class="far fa-calendar-alt text-sky-400"></i>
                            <span>
                                {{ $profile->category->event_date?->format('d M Y') ?: 'Fleksibel' }}
                                @if($profile->category->event_time)
                                    &bull; {{ $profile->category->event_time }}
                                @endif
                            </span>
                        </div>
                    @endif
                    @if($profile->category?->location)
                        <div class="flex items-center gap-1.5 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700/50">
                            <i class="fas fa-location-dot text-purple-400"></i>
                            <span>{{ $profile->category->location }}</span>
                        </div>
                    @endif
                    <div class="flex items-center gap-1.5 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700/50">
                        <i class="fas fa-building text-blue-400"></i>
                        <span>{{ $profile->institution ?: '-' }}</span>
                    </div>
                    <div class="flex items-center gap-1.5 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700/50">
                        <i class="fas fa-map-marker-alt text-amber-400"></i>
                        <span>{{ $profile->city ?: '-' }}</span>
                    </div>
                    @if($profile->category?->instagram_url)
                        <a href="{{ $profile->category->instagram_url }}" target="_blank" rel="noopener noreferrer"
                           class="flex items-center gap-1.5 bg-pink-500/15 hover:bg-pink-500/25 px-3 py-1.5 rounded-lg border border-pink-400/30 text-pink-200 transition">
                            <i class="fab fa-instagram text-pink-400"></i>
                            <span>Instagram Event</span>
                        </a>
                    @endif
                </div>
            </div>

            <div class="flex flex-wrap items-center gap-3 self-start md:self-auto">
                @if(!empty($adminWhatsapp))
                    <a href="https://wa.me/{{ $adminWhatsapp }}?text={{ urlencode('Halo Admin Elcoding, saya ' . auth()->user()->name . ' peserta seminar (' . ($profile->category->name ?? 'Umum') . ').') }}"
                       target="_blank"
                       class="inline-flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-2xl transition shadow-lg shadow-emerald-500/20">
                        <i class="fab fa-whatsapp text-sm"></i> Hubungi Admin
                    </a>
                @endif
                <a href="{{ route('seminar.profile') }}" class="inline-flex items-center gap-2 px-5 py-3 bg-slate-800/80 hover:bg-slate-700/80 text-white text-xs font-semibold rounded-2xl border border-slate-700 transition shadow-md">
                    <i class="fas fa-user-edit text-emerald-400"></i> Edit Profil
                </a>
            </div>
        </div>
    </div>

    <!-- Promo Notice Card -->
    <div class="relative bg-gradient-to-br from-amber-500/15 via-emerald-500/10 to-indigo-500/15 border border-amber-400/30 rounded-3xl p-8 sm:p-10 text-center shadow-2xl overflow-hidden">
        <div class="absolute -top-16 -left-16 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none"></div>
        <div class="absolute -bottom-16 -right-16 w-48 h-48 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none"></div>

        <div class="relative z-10 max-w-2xl mx-auto space-y-4">
            <div class="w-16 h-16 mx-auto rounded-2xl bg-amber-500/20 border border-amber-400/30 text-amber-300 flex items-center justify-center text-3xl shadow-lg">
                <i class="fas fa-bullhorn"></i>
            </div>
            <span class="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                Informasi Peserta Seminar
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Nantikan promo -promo dan diskon menarik
            </h2>
            <p class="text-sm text-slate-300 leading-relaxed">
                Penawaran spesial, potongan biaya program kursus/bootcamp, dan benefit eksklusif khusus peserta <strong class="text-emerald-300">{{ $profile->category->name ?? 'seminar' }}</strong> akan segera hadir di dashboard ini dan diinformasikan melalui kontak WhatsApp atau email Anda.
            </p>
        </div>
    </div>

    <!-- Collected Participant Data Summary -->
    <div class="bg-slate-800/70 border border-slate-700/70 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700/70 pb-4 mb-6">
            <div>
                <h3 class="text-lg font-extrabold text-white flex items-center gap-2">
                    <i class="fas fa-id-card text-emerald-400"></i> Ringkasan Data Peserta
                </h3>
                <p class="text-xs text-slate-400 mt-0.5">Pastikan data kontak Anda selalu aktif dan akurat.</p>
            </div>
            <a href="{{ route('seminar.profile') }}" class="px-4 py-2 bg-slate-900 hover:bg-slate-700 text-emerald-400 text-xs font-bold rounded-xl border border-slate-700 transition self-start sm:self-auto">
                <i class="fas fa-pen mr-1"></i> Perbarui Data
            </a>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div class="bg-slate-900/60 border border-slate-700/60 rounded-2xl p-4">
                <span class="text-slate-400 block mb-1">Nama Lengkap</span>
                <strong class="text-sm text-white">{{ auth()->user()->name }}</strong>
            </div>
            <div class="bg-slate-900/60 border border-slate-700/60 rounded-2xl p-4">
                <span class="text-slate-400 block mb-1">Email</span>
                <strong class="text-sm text-white break-all">{{ auth()->user()->email }}</strong>
            </div>
            <div class="bg-slate-900/60 border border-slate-700/60 rounded-2xl p-4">
                <span class="text-slate-400 block mb-1">No. WhatsApp</span>
                <strong class="text-sm text-emerald-300">{{ $profile->phone_number }}</strong>
            </div>
            <div class="bg-slate-900/60 border border-slate-700/60 rounded-2xl p-4">
                <span class="text-slate-400 block mb-1">Event / Kategori Seminar</span>
                <strong class="text-sm text-white">{{ $profile->category->name ?? 'Umum' }}</strong>
            </div>
            <div class="bg-slate-900/60 border border-slate-700/60 rounded-2xl p-4">
                <span class="text-slate-400 block mb-1">Instansi / Perusahaan / Kampus</span>
                <strong class="text-sm text-white">{{ $profile->institution ?: '-' }}</strong>
            </div>
            <div class="bg-slate-900/60 border border-slate-700/60 rounded-2xl p-4">
                <span class="text-slate-400 block mb-1">Profesi &amp; Kota</span>
                <strong class="text-sm text-white">{{ $profile->occupation ?: '-' }} &bull; {{ $profile->city ?: '-' }}</strong>
            </div>
        </div>

        @if($profile->notes)
            <div class="mt-4 bg-slate-900/60 border border-slate-700/60 rounded-2xl p-4 text-xs">
                <span class="text-slate-400 block mb-1">Kebutuhan / Topik yang Diminati</span>
                <p class="text-slate-200">{{ $profile->notes }}</p>
            </div>
        @endif
    </div>
</div>
@endsection
