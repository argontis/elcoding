<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pendaftaran Peserta Seminar - elc.my.id</title>
    <link rel="icon" href="{{ asset('favicon.ico') }}">
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
    </style>
</head>
<body class="bg-slate-900 text-white min-h-screen flex items-center justify-center p-4 md:p-8 relative overflow-x-hidden">
    <!-- Background Decor -->
    <div class="absolute -top-40 -left-40 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none"></div>

    <div class="w-full max-w-2xl bg-slate-800/80 backdrop-blur-xl border border-slate-700/60 rounded-3xl p-6 md:p-10 shadow-2xl relative z-10 my-8">
        <!-- Header -->
        <div class="text-center mb-8">
            <a href="{{ url('/') }}" class="inline-block mb-4">
                <img src="{{ asset('gambar/aset/logo.png?v=2') }}" alt="Elcoding" class="h-10 mx-auto">
            </a>
            <span class="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-full mb-2">
                <i class="fas fa-microphone-alt mr-1"></i> Portal Pendaftaran Peserta Seminar / Event
            </span>
            <h1 class="text-2xl md:text-3xl font-extrabold text-white">Lengkapi Data Peserta Seminar</h1>
            <p class="text-slate-400 text-sm mt-1">Daftar seminar dengan mengisi data peserta dan mengunggah bukti pembayaran.</p>

            <!-- Compact 4-Step Flow Indicator -->
            <div class="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-left">
                <div class="bg-slate-900/70 border border-slate-700/80 rounded-xl px-3 py-2 flex items-center gap-2">
                    <span class="w-5 h-5 rounded-full bg-slate-700 text-slate-300 text-[11px] font-bold flex items-center justify-center shrink-0">1</span>
                    <span class="text-[11px] text-slate-300 font-semibold leading-tight">Lihat Event</span>
                </div>
                <div class="bg-slate-900/70 border border-slate-700/80 rounded-xl px-3 py-2 flex items-center gap-2">
                    <span class="w-5 h-5 rounded-full bg-slate-700 text-slate-300 text-[11px] font-bold flex items-center justify-center shrink-0">2</span>
                    <span class="text-[11px] text-slate-300 font-semibold leading-tight">Bayar / WA</span>
                </div>
                <div class="bg-emerald-500/15 border border-emerald-500/40 rounded-xl px-3 py-2 flex items-center gap-2">
                    <span class="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 text-[11px] font-extrabold flex items-center justify-center shrink-0">3</span>
                    <span class="text-[11px] text-emerald-300 font-bold leading-tight">Form &amp; Bukti Bayar</span>
                </div>
                <div class="bg-slate-900/70 border border-slate-700/80 rounded-xl px-3 py-2 flex items-center gap-2">
                    <span class="w-5 h-5 rounded-full bg-slate-700 text-slate-300 text-[11px] font-bold flex items-center justify-center shrink-0">4</span>
                    <span class="text-[11px] text-slate-300 font-semibold leading-tight">Otomatis Login</span>
                </div>
            </div>
        </div>

        @if(auth()->user()?->isPendingRole())
            <div class="mb-4">
                <a href="{{ route('register.choose-role') }}" class="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-emerald-400 transition">
                    <i class="fas fa-arrow-left"></i> Kembali ke Pilih Peran
                </a>
            </div>
        @endif

        @if ($errors->any())
            <div class="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-2xl mb-6 text-sm">
                <div class="font-bold flex items-center gap-2 mb-1">
                    <i class="fas fa-exclamation-circle"></i> Mohon perbaiki kesalahan berikut:
                </div>
                <ul class="list-disc list-inside space-y-1 text-slate-300">
                    @foreach ($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        @if($selectedCategory)
            <div class="bg-indigo-500/10 border border-indigo-400/25 p-4 rounded-2xl mb-6 space-y-3">
                <div class="flex flex-col sm:flex-row sm:items-center gap-4">
                    @if($selectedCategory->banner_url)
                        <img src="{{ $selectedCategory->banner_url }}" alt="{{ $selectedCategory->name }}"
                             class="w-full sm:w-24 h-28 sm:h-20 rounded-xl object-cover border border-slate-700 shrink-0">
                    @endif
                    <div class="flex-1 min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="text-[11px] text-indigo-300 font-semibold uppercase tracking-wider">Event yang dipilih</span>
                            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold {{ ($selectedCategory->price ?? 0) <= 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blue-500/20 text-blue-200' }}">
                                {{ $selectedCategory->formatted_price }}
                            </span>
                        </div>
                        <strong class="block text-white text-base mt-1">{{ $selectedCategory->name }}</strong>
                        @if($selectedCategory->event_date || $selectedCategory->event_time || $selectedCategory->location)
                            <span class="block text-xs text-slate-400 mt-1">
                                {{ $selectedCategory->event_date?->format('d M Y') }}
                                @if($selectedCategory->event_time)
                                    &bull; {{ $selectedCategory->event_time }}
                                @endif
                                @if($selectedCategory->location)
                                    &bull; {{ $selectedCategory->location }}
                                @endif
                            </span>
                        @endif
                    </div>
                </div>
                <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-indigo-400/15">
                    @if($selectedCategory->is_public)
                        <a href="{{ route('seminar.event.show', $selectedCategory->slug) }}"
                           class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/70 hover:bg-slate-900 text-slate-200 text-xs font-semibold border border-slate-700 transition">
                            <i class="fas fa-arrow-left"></i> Kembali ke Detail Event
                        </a>
                    @endif
                    <a href="{{ $selectedCategory->whatsapp_link }}" target="_blank" rel="noopener noreferrer"
                       class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 text-xs font-bold border border-emerald-500/30 transition">
                        <i class="fab fa-whatsapp"></i> Belum bayar / perlu konsultasi? Chat WA
                    </a>
                </div>
            </div>
        @endif

        @include('partials.event-login-prompt', ['darkTheme' => true])

            @php
                $selectedCat = old('seminar_category_id', $selectedCategory?->id ?? $profile?->seminar_category_id ?? ($categories->count() > 0 ? $categories->first()->id : 'other'));
                $isOtherSelected = $categories->count() === 0 || (string) $selectedCat === 'other';
                $selectedCategoryPrice = $isOtherSelected ? 0 : (int) ($categories->firstWhere('id', (int) $selectedCat)?->price ?? 0);
                $initialRequiresProof = $selectedCategoryPrice > 0;
            @endphp

            <form action="{{ route('register.seminar.store') }}" method="POST" enctype="multipart/form-data" class="space-y-6">
                @csrf

                @guest
                    <div class="space-y-4">
                        <h3 class="text-sm font-bold uppercase tracking-wider text-emerald-400 border-b border-slate-700 pb-2">
                            <i class="fas fa-user-plus mr-1"></i> Buat Akun Peserta
                        </h3>
                        <div>
                            <label class="block text-xs font-semibold text-slate-300 mb-1">Nama Lengkap *</label>
                            <input type="text" name="name" value="{{ old('name') }}" required autocomplete="name"
                                   class="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition text-white placeholder-slate-500">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-300 mb-1">Email *</label>
                            <input type="email" name="email" value="{{ old('email') }}" required autocomplete="email"
                                   class="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition text-white placeholder-slate-500">
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-semibold text-slate-300 mb-1">Password *</label>
                                <input type="password" name="password" required autocomplete="new-password"
                                       class="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition text-white">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-slate-300 mb-1">Konfirmasi Password *</label>
                                <input type="password" name="password_confirmation" required autocomplete="new-password"
                                       class="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition text-white">
                            </div>
                        </div>
                        <p class="text-xs text-slate-400">Sudah punya akun? <a href="{{ route('login', ['redirect' => request()->getRequestUri()]) }}" class="text-emerald-400 hover:underline">Login</a> terlebih dahulu.</p>
                    </div>
                @endguest

            <!-- Section 1: Kategori Seminar / Event -->
            <div class="space-y-4">
                <h3 class="text-sm font-bold uppercase tracking-wider text-emerald-400 border-b border-slate-700 pb-2">
                    <i class="fas fa-tags mr-1"></i> 1. Pilih Event / Kategori Seminar *
                </h3>

                @if($categories->count() > 0)
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        @foreach($categories as $category)
                            @php $catPrice = (int) ($category->price ?? 0); @endphp
                            <label class="cursor-pointer">
                                <input type="radio"
                                       name="seminar_category_id"
                                       value="{{ $category->id }}"
                                       data-price="{{ $catPrice }}"
                                       class="peer sr-only"
                                       onchange="toggleCustomCategory(); updatePaymentProofSection();"
                                       {{ (string) $selectedCat === (string) $category->id ? 'checked' : '' }}
                                       required>
                                <div class="h-full p-4 rounded-2xl bg-slate-900/70 border border-slate-700 peer-checked:border-emerald-400 peer-checked:bg-emerald-500/10 transition flex flex-col justify-between">
                                    <div>
                                        <div class="flex items-center justify-between gap-2 mb-1">
                                            <span class="font-bold text-sm text-white">{{ $category->name }}</span>
                                            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 {{ $catPrice <= 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blue-500/20 text-blue-200' }}">
                                                {{ $category->formatted_price }}
                                            </span>
                                        </div>
                                        @if($category->description)
                                            <p class="text-xs text-slate-400 line-clamp-2">{{ $category->description }}</p>
                                        @endif
                                    </div>
                                    @if($category->event_date || $category->location)
                                        <div class="mt-3 pt-2 border-t border-slate-800 flex flex-wrap gap-2 text-[11px] text-slate-400">
                                            @if($category->event_date)
                                                <span><i class="fas fa-calendar-day text-emerald-400 mr-1"></i>{{ $category->event_date->format('d M Y') }}</span>
                                            @endif
                                            @if($category->location)
                                                <span><i class="fas fa-map-marker-alt text-blue-400 mr-1"></i>{{ $category->location }}</span>
                                            @endif
                                        </div>
                                    @endif
                                </div>
                            </label>
                        @endforeach

                        <!-- Option: Lainnya / Tulis Kategori Baru -->
                        <label class="cursor-pointer">
                            <input type="radio"
                                   name="seminar_category_id"
                                   value="other"
                                   data-price="0"
                                   class="peer sr-only"
                                   onchange="toggleCustomCategory(); updatePaymentProofSection();"
                                   {{ (string) $selectedCat === 'other' ? 'checked' : '' }}
                                   required>
                            <div class="h-full p-4 rounded-2xl bg-slate-900/70 border border-dashed border-amber-500/40 peer-checked:border-amber-400 peer-checked:bg-amber-500/10 transition flex flex-col justify-between">
                                <div>
                                    <div class="flex items-center justify-between gap-2 mb-1">
                                        <span class="font-bold text-sm text-amber-300">
                                            <i class="fas fa-plus-circle mr-1"></i> Lainnya / Event Belum Ada di Daftar
                                        </span>
                                        <i class="fas fa-check-circle text-amber-400 opacity-0 peer-checked:opacity-100"></i>
                                    </div>
                                    <p class="text-xs text-slate-400">Tulis nama seminar atau event yang Anda ikuti secara manual.</p>
                                </div>
                            </div>
                        </label>
                    </div>
                @else
                    <input type="hidden" name="seminar_category_id" value="other" data-price="0">
                    <div class="bg-amber-500/10 border border-amber-500/30 text-amber-300 p-4 rounded-2xl text-xs">
                        <i class="fas fa-info-circle mr-1"></i> Daftar seminar dari admin belum tersedia. Silakan tuliskan nama seminar / event yang Anda ikuti di bawah ini.
                    </div>
                @endif

                <div id="customCategoryWrapper" class="{{ $isOtherSelected ? '' : 'hidden' }}">
                    <label class="block text-xs font-semibold text-amber-300 mb-1.5">
                        Nama Seminar / Event Baru *
                    </label>
                    <input type="text"
                           name="custom_category_name"
                           id="customCategoryInput"
                           value="{{ old('custom_category_name') }}"
                           {{ $isOtherSelected ? 'required' : '' }}
                           class="w-full bg-slate-900/80 border border-amber-500/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 transition text-white placeholder-slate-500"
                           placeholder="Contoh: Seminar Digital Marketing UMKM Bekasi 2026">
                </div>
            </div>

            <!-- Section 2: Data Peserta -->
            <div class="space-y-4 pt-2">
                <h3 class="text-sm font-bold uppercase tracking-wider text-emerald-400 border-b border-slate-700 pb-2">
                    <i class="fas fa-id-card mr-1"></i> 2. Data Diri &amp; Kontak
                </h3>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1">No. WhatsApp Aktif *</label>
                        <input type="text" name="phone_number" value="{{ old('phone_number', $profile?->phone_number ?? '') }}" required
                               class="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition text-white placeholder-slate-500"
                               placeholder="Contoh: 081234567890">
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1">Profesi / Status *</label>
                        <select name="occupation" required
                                class="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition text-white">
                            @php $selectedOccupation = old('occupation', $profile?->occupation ?? ''); @endphp
                            <option value="" disabled {{ $selectedOccupation === '' ? 'selected' : '' }}>Pilih Profesi / Status</option>
                            @foreach(['Pelajar / Mahasiswa', 'Karyawan / Profesional', 'Wirausaha / UMKM', 'Guru / Dosen', 'Umum'] as $occ)
                                <option value="{{ $occ }}" {{ $selectedOccupation === $occ ? 'selected' : '' }}>{{ $occ }}</option>
                            @endforeach
                        </select>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1">Instansi / Perusahaan / Kampus *</label>
                        <input type="text" name="institution" value="{{ old('institution', $profile?->institution ?? '') }}" required
                               class="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition text-white placeholder-slate-500"
                               placeholder="Contoh: Universitas Indonesia / PT Maju Jaya">
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1">Kota / Domisili *</label>
                        <input type="text" name="city" value="{{ old('city', $profile?->city ?? '') }}" required
                               class="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition text-white placeholder-slate-500"
                               placeholder="Contoh: Bekasi / Jakarta / Tegal">
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-300 mb-1">Kebutuhan / Topik yang Diminati (Opsional)</label>
                    <textarea name="notes" rows="2"
                              class="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition text-white placeholder-slate-500"
                              placeholder="Ceritakan singkat minat belajar, bisnis, atau layanan yang sedang Anda cari...">{{ old('notes', $profile?->notes ?? '') }}</textarea>
                </div>
            </div>

            <div id="freeEventNoticeSection" class="{{ $initialRequiresProof ? 'hidden' : '' }} rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-200 leading-relaxed">
                <i class="fas fa-check-circle text-emerald-400 mr-1"></i>
                Event ini <strong>GRATIS</strong> &mdash; tidak perlu unggah bukti pembayaran. Akun peserta Anda langsung dibuat otomatis.
            </div>

            <div id="paymentProofSection" class="space-y-3 pt-2 {{ $initialRequiresProof ? '' : 'hidden' }}">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 pb-2">
                    <h3 class="text-sm font-bold uppercase tracking-wider text-emerald-400">
                        <i class="fas fa-receipt mr-1"></i> 3. Bukti Pembayaran *
                    </h3>
                    <span class="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
                        Wajib Diunggah
                    </span>
                </div>

                @if($selectedCategory?->payment_info)
                    <div class="bg-blue-500/10 border border-blue-400/25 rounded-2xl p-4 text-xs text-slate-200 leading-relaxed">
                        <span class="block text-[11px] font-bold uppercase tracking-wider text-blue-300 mb-1">
                            <i class="fas fa-wallet mr-1"></i> Instruksi Pembayaran Event
                        </span>
                        {!! nl2br(e($selectedCategory->payment_info)) !!}
                    </div>
                @endif

                <label for="paymentProofInput"
                       class="block rounded-2xl border-2 border-dashed border-emerald-500/40 bg-slate-900/70 hover:border-emerald-400 p-5 text-center cursor-pointer transition">
                    <input type="file"
                           id="paymentProofInput"
                           name="payment_proof"
                           accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                           {{ $initialRequiresProof ? 'required' : '' }}
                           class="sr-only"
                           onchange="previewPaymentProof(this)">
                    <div id="paymentProofPlaceholder" class="space-y-2">
                        <div class="w-12 h-12 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center text-xl">
                            <i class="fas fa-cloud-upload-alt"></i>
                        </div>
                        <p class="text-sm font-bold text-white">Klik untuk memilih file bukti pembayaran</p>
                        <p class="text-xs text-slate-400">Format JPG, JPEG, PNG, atau PDF &bull; Maksimal 5 MB</p>
                    </div>
                    <div id="paymentProofSelected" class="hidden space-y-3">
                        <img id="paymentProofImagePreview" src="" alt="Preview Bukti Pembayaran" class="hidden max-h-48 mx-auto rounded-xl border border-slate-700 object-contain">
                        <div id="paymentProofPdfBadge" class="hidden inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-red-500/15 border border-red-400/30 text-red-300 text-xs font-bold">
                            <i class="fas fa-file-pdf text-base"></i>
                            <span>Dokumen PDF Siap Diunggah</span>
                        </div>
                        <p class="text-xs text-emerald-300 font-semibold">
                            <i class="fas fa-check-circle mr-1"></i> <span id="paymentProofFileName"></span>
                        </p>
                        <span class="inline-block text-[11px] text-slate-400 underline">Klik area ini untuk mengganti file</span>
                    </div>
                </label>

                @php
                    $waFallbackDigits = preg_replace('/\D+/', '', (string) ($whatsappNumber ?? '6281476652656')) ?: '6281476652656';
                    if (str_starts_with($waFallbackDigits, '0')) {
                        $waFallbackDigits = '62' . substr($waFallbackDigits, 1);
                    }
                    $waProofLink = $selectedCategory
                        ? $selectedCategory->whatsapp_link
                        : ('https://wa.me/' . $waFallbackDigits . '?text=' . urlencode('Halo Admin Elcoding, saya membutuhkan informasi pembayaran untuk pendaftaran peserta seminar.'));
                @endphp
                <p class="text-xs text-slate-400">
                    Butuh detail rekening atau konsultasi sebelum transfer?
                    <a href="{{ $waProofLink }}" target="_blank" rel="noopener noreferrer" class="text-emerald-400 font-semibold hover:underline">
                        <i class="fab fa-whatsapp"></i> Chat Admin via WhatsApp
                    </a>
                </p>
            </div>

            <!-- Submit Button -->
            <div class="pt-4">
                <button type="submit"
                        id="seminarSubmitBtn"
                        class="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/30 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                    <i class="fas fa-check-circle"></i>
                    <span id="seminarSubmitLabel">{{ $initialRequiresProof ? 'Daftar & Upload Bukti Bayar' : 'Daftar Gratis & Masuk Dashboard' }}</span>
                </button>
            </div>
        </form>
    </div>

    <script>
        function updatePaymentProofSection() {
            const checkedRadio = document.querySelector('input[name="seminar_category_id"]:checked');
            const hiddenCat = document.querySelector('input[type="hidden"][name="seminar_category_id"]');
            const price = checkedRadio
                ? parseInt(checkedRadio.dataset.price || '0', 10)
                : (hiddenCat ? parseInt(hiddenCat.dataset.price || '0', 10) : 0);
            const isPaid = price > 0;

            const proofSection = document.getElementById('paymentProofSection');
            const freeNotice = document.getElementById('freeEventNoticeSection');
            const proofInput = document.getElementById('paymentProofInput');
            const submitLabel = document.getElementById('seminarSubmitLabel');

            if (proofSection) proofSection.classList.toggle('hidden', !isPaid);
            if (freeNotice) freeNotice.classList.toggle('hidden', isPaid);
            if (proofInput) proofInput.required = isPaid;
            if (submitLabel) {
                submitLabel.textContent = isPaid ? 'Daftar & Upload Bukti Bayar' : 'Daftar Gratis & Masuk Dashboard';
            }
        }

        document.addEventListener('DOMContentLoaded', updatePaymentProofSection);
        function toggleCustomCategory() {
            const selected = document.querySelector('input[name="seminar_category_id"]:checked')?.value;
            const wrapper = document.getElementById('customCategoryWrapper');
            const input = document.getElementById('customCategoryInput');
            if (!wrapper || !input) return;

            const isOther = selected === 'other';
            wrapper.classList.toggle('hidden', !isOther);
            input.required = isOther;
            if (isOther) {
                input.focus();
            }
        }

        function previewPaymentProof(input) {
            const file = input.files && input.files[0];
            const placeholder = document.getElementById('paymentProofPlaceholder');
            const selectedBox = document.getElementById('paymentProofSelected');
            const imgPreview = document.getElementById('paymentProofImagePreview');
            const pdfBadge = document.getElementById('paymentProofPdfBadge');
            const fileNameEl = document.getElementById('paymentProofFileName');

            if (!file) {
                placeholder.classList.remove('hidden');
                selectedBox.classList.add('hidden');
                return;
            }

            placeholder.classList.add('hidden');
            selectedBox.classList.remove('hidden');
            fileNameEl.textContent = file.name;

            if (file.type && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function (ev) {
                    imgPreview.src = ev.target.result;
                    imgPreview.classList.remove('hidden');
                    pdfBadge.classList.add('hidden');
                };
                reader.readAsDataURL(file);
            } else {
                imgPreview.classList.add('hidden');
                pdfBadge.classList.remove('hidden');
            }
        }
    </script>
</body>
</html>
