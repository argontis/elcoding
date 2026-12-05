@extends('admin.layout')

@php
    $isEdit = isset($category);
    $highlightsText = old('highlights_text', $isEdit && is_array($category->highlights) ? implode("\n", $category->highlights) : '');
    $eventTypes = ['Seminar', 'Webinar', 'Workshop', 'Bootcamp', 'Talkshow', 'Sharing Session'];
@endphp

@section('title', ($isEdit ? 'Edit Seminar / Event' : 'Tambah Seminar / Event') . ' - Admin Elcoding')

@section('content')
<div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-3">
            <a href="{{ route('admin.seminar.categories.index') }}" class="p-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl transition">
                <i class="fas fa-arrow-left"></i>
            </a>
            <div>
                <h1 class="text-2xl font-extrabold text-slate-800">{{ $isEdit ? 'Edit Seminar / Event' : 'Tambah Seminar / Event Baru' }}</h1>
                <p class="text-slate-500 text-xs sm:text-sm mt-0.5">Lengkapi detail acara, poster, pembicara, link Instagram, info pembayaran, dan jadwal agar tampil profesional di halaman publik.</p>
            </div>
        </div>

        @if($isEdit && $category->is_active && $category->is_public)
            <a href="{{ route('seminar.event.show', $category->slug) }}" target="_blank" rel="noopener noreferrer"
               class="px-4 py-2 bg-white border border-slate-200 hover:border-blue-400 text-slate-700 hover:text-blue-600 rounded-xl text-xs font-bold inline-flex items-center gap-2 self-start sm:self-auto transition">
                <i class="fas fa-external-link-alt"></i> Lihat Halaman Publik
            </a>
        @endif
    </div>

    @if($errors->any())
        <div class="p-4 bg-red-50 text-red-700 rounded-2xl border border-red-200 text-sm">
            <p class="font-bold mb-1"><i class="fas fa-exclamation-circle mr-1"></i> Mohon periksa kembali isian berikut:</p>
            <ul class="list-disc list-inside space-y-0.5 text-xs">
                @foreach($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form action="{{ $isEdit ? route('admin.seminar.categories.update', $category->id) : route('admin.seminar.categories.store') }}"
          method="POST"
          enctype="multipart/form-data"
          class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        @csrf
        @if($isEdit)
            @method('PUT')
        @endif

        <!-- Left 2 Columns -->
        <div class="lg:col-span-2 space-y-6">
            <!-- Informasi Utama -->
            <div class="surface-card p-6 space-y-5">
                <h2 class="text-base font-extrabold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <i class="fas fa-bullhorn text-blue-600"></i> Informasi Utama Event
                </h2>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Judul Seminar / Event <span class="text-red-500">*</span></label>
                    <input type="text" name="name" value="{{ old('name', $category->name ?? '') }}" required
                           placeholder="Contoh: Seminar Nasional AI & Karir Tech 2026"
                           class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:bg-white transition">
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Tipe Event</label>
                        <input type="text" name="event_type" id="eventTypeInput" list="seminarTypeList"
                               value="{{ old('event_type', $category->event_type ?? 'Seminar') }}"
                               placeholder="Seminar, Webinar, Workshop..."
                               class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:bg-white transition">
                        <datalist id="seminarTypeList">
                            @foreach($eventTypes as $typeOption)
                                <option value="{{ $typeOption }}">
                            @endforeach
                        </datalist>
                        <div class="flex flex-wrap gap-1.5 mt-2">
                            @foreach($eventTypes as $typeOption)
                                <button type="button"
                                        onclick="document.getElementById('eventTypeInput').value = @js($typeOption)"
                                        class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 text-[11px] font-semibold border border-slate-200 transition">
                                    {{ $typeOption }}
                                </button>
                            @endforeach
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Format Pelaksanaan</label>
                        @php $selectedFormat = old('format', $category->format ?? 'Online'); @endphp
                        <select name="format" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:bg-white transition">
                            @foreach(['Online', 'Offline', 'Hybrid'] as $fmt)
                                <option value="{{ $fmt }}" {{ $selectedFormat === $fmt ? 'selected' : '' }}>{{ $fmt }}</option>
                            @endforeach
                        </select>
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Ringkasan Singkat (Tampil di Kartu Katalog)</label>
                    <textarea name="description" rows="2"
                              placeholder="Ringkasan 1-2 kalimat tentang fokus acara ini..."
                              class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:bg-white transition">{{ old('description', $category->description ?? '') }}</textarea>
                </div>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Deskripsi Lengkap, Materi &amp; Rundown Acara</label>
                    <textarea name="full_description" rows="8" class="rich-text">{{ old('full_description', $category->full_description ?? '') }}</textarea>
                    <p class="text-[11px] text-slate-500 mt-1.5">Anda dapat menuliskan detail materi, rundown sesi, syarat peserta, maupun poin penting lainnya.</p>
                </div>
            </div>

            <!-- Jadwal, Lokasi & Kuota -->
            <div class="surface-card p-6 space-y-5">
                <h2 class="text-base font-extrabold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <i class="fas fa-calendar-alt text-emerald-600"></i> Jadwal, Lokasi &amp; Kuota
                </h2>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Tanggal Event</label>
                        <input type="date" name="event_date"
                               value="{{ old('event_date', $isEdit && $category->event_date ? $category->event_date->format('Y-m-d') : '') }}"
                               class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Jam / Waktu</label>
                        <input type="text" name="event_time"
                               value="{{ old('event_time', $category->event_time ?? '') }}"
                               placeholder="Contoh: 09:00 - 12:00 WIB"
                               class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div class="sm:col-span-2">
                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Lokasi / Platform</label>
                        <input type="text" name="location"
                               value="{{ old('location', $category->location ?? '') }}"
                               placeholder="Contoh: Zoom Meeting / Aula Kampus Bekasi"
                               class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Kuota Peserta (Opsional)</label>
                        <input type="number" min="1" name="quota"
                               value="{{ old('quota', $category->quota ?? '') }}"
                               placeholder="Contoh: 100"
                               class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Batas Pendaftaran (Opsional)</label>
                    <input type="date" name="registration_deadline"
                           value="{{ old('registration_deadline', $isEdit && $category->registration_deadline ? $category->registration_deadline->format('Y-m-d') : '') }}"
                           class="w-full sm:w-1/2 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                </div>
            </div>

            <!-- Fasilitas / Benefit -->
            <div class="surface-card p-6 space-y-4">
                <h2 class="text-base font-extrabold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <i class="fas fa-gift text-amber-500"></i> Benefit &amp; Fasilitas Peserta
                </h2>
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Daftar Benefit (1 poin per baris)</label>
                    <textarea name="highlights_text" rows="4"
                              placeholder="E-Certificate Resmi&#10;Rekaman Video &amp; Slide Materi&#10;Sesi Tanya Jawab Interaktif&#10;Promo Khusus Program Elcoding"
                              class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:bg-white transition">{{ $highlightsText }}</textarea>
                </div>
            </div>

            <!-- Pembicara / Pemateri -->
            <div class="surface-card p-6 space-y-5">
                <h2 class="text-base font-extrabold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <i class="fas fa-microphone-alt text-indigo-600"></i> Pembicara / Pemateri (Opsional)
                </h2>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Nama Pembicara</label>
                        <input type="text" name="speaker_name"
                               value="{{ old('speaker_name', $category->speaker_name ?? '') }}"
                               placeholder="Contoh: Rizky Pratama, S.Kom"
                               class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Jabatan / Keahlian</label>
                        <input type="text" name="speaker_title"
                               value="{{ old('speaker_title', $category->speaker_title ?? '') }}"
                               placeholder="Contoh: Senior AI Engineer &amp; Mentor Elcoding"
                               class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Foto Pembicara (JPG, PNG, WEBP, Maks 3MB)</label>
                    <div class="flex flex-col sm:flex-row sm:items-center gap-4">
                        <img id="speakerPreviewImg"
                             src="{{ $isEdit && $category->speaker_photo_url ? $category->speaker_photo_url : '' }}"
                             alt="Foto Pembicara"
                             class="w-16 h-16 rounded-2xl object-cover border border-slate-200 {{ $isEdit && $category->speaker_photo_url ? '' : 'hidden' }}">
                        <div class="flex-1 space-y-2">
                            <input type="file" name="speaker_photo" id="speakerPhotoInput" accept="image/jpeg,image/png,image/webp"
                                   class="block w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer">
                            @if($isEdit && $category->speaker_photo_path)
                                <label class="inline-flex items-center gap-2 text-xs text-red-600 font-semibold cursor-pointer">
                                    <input type="checkbox" name="remove_speaker_photo" value="1" class="rounded border-slate-300 text-red-600">
                                    Hapus foto pembicara saat ini
                                </label>
                            @endif
                        </div>
                    </div>
                </div>
            </div>

            <!-- Instagram, Pembayaran & WhatsApp -->
            <div class="surface-card p-6 space-y-5">
                <h2 class="text-base font-extrabold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <i class="fab fa-whatsapp text-emerald-600"></i> Instagram, Info Pembayaran &amp; WhatsApp
                </h2>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Link Postingan / Profil Instagram Event</label>
                    <div class="relative">
                        <i class="fab fa-instagram absolute left-3.5 top-1/2 -translate-y-1/2 text-pink-500"></i>
                        <input type="text" name="instagram_url"
                               value="{{ old('instagram_url', $category->instagram_url ?? '') }}"
                               placeholder="https://instagram.com/p/... atau @elcoding.id"
                               class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/30">
                    </div>
                    <p class="text-[11px] text-slate-500 mt-1">Bisa isi URL postingan Instagram atau username @akun.</p>
                </div>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Informasi / Instruksi Pembayaran</label>
                    <textarea name="payment_info" rows="3"
                              placeholder="Contoh: Transfer ke BCA 1234567890 a.n. Elcoding Academy, atau konfirmasi pembayaran terlebih dahulu ke WhatsApp Admin lalu unggah bukti transfer di formulir pendaftaran."
                              class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:bg-white transition">{{ old('payment_info', $category->payment_info ?? '') }}</textarea>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Nomor WhatsApp Khusus Event (Opsional)</label>
                        <input type="text" name="whatsapp_contact"
                               value="{{ old('whatsapp_contact', $category->whatsapp_contact ?? '') }}"
                               placeholder="Kosongkan untuk pakai WA default"
                               class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40">
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Template Pesan WhatsApp (Opsional)</label>
                        <input type="text" name="whatsapp_message"
                               value="{{ old('whatsapp_message', $category->whatsapp_message ?? '') }}"
                               placeholder="Otomatis jika dikosongkan"
                               class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40">
                    </div>
                </div>
            </div>
        </div>

        <!-- Right Sidebar Column -->
        <div class="space-y-6">
            <!-- Poster / Banner Event -->
            <div class="surface-card p-6 space-y-4">
                <h2 class="text-base font-extrabold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <i class="fas fa-image text-purple-600"></i> Poster / Banner Event
                </h2>

                <div id="bannerPreviewWrapper" class="{{ $isEdit && $category->banner_url ? '' : 'hidden' }} rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                    <img id="bannerPreviewImg"
                         src="{{ $isEdit && $category->banner_url ? $category->banner_url : '' }}"
                         alt="Banner Event"
                         class="w-full max-h-64 object-cover">
                </div>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-2">Upload Gambar Banner / Poster</label>
                    <input type="file" name="banner" id="bannerInput" accept="image/jpeg,image/png,image/webp"
                           class="block w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer">
                    <p class="text-[11px] text-slate-500 mt-2">Format JPG, PNG, WEBP. Maksimal 5 MB. Mendukung banner 16:9 maupun poster Instagram 4:5.</p>
                </div>

                @if($isEdit && $category->banner_path)
                    <label class="inline-flex items-center gap-2 text-xs text-red-600 font-semibold cursor-pointer">
                        <input type="checkbox" name="remove_banner" value="1" class="rounded border-slate-300 text-red-600">
                        Hapus poster saat ini
                    </label>
                @endif
            </div>

            <!-- Harga Tiket -->
            <div class="surface-card p-6 space-y-4">
                <h2 class="text-base font-extrabold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <i class="fas fa-ticket-alt text-blue-600"></i> Biaya Pendaftaran
                </h2>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Harga Tiket (Rp)</label>
                    <input type="number" min="0" name="price"
                           value="{{ old('price', $category->price ?? 0) }}"
                           placeholder="0 = Gratis"
                           class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                    <p class="text-[11px] text-slate-500 mt-1">Isi <code>0</code> jika event gratis.</p>
                </div>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Harga Coret / Normal (Opsional)</label>
                    <input type="number" min="0" name="original_price"
                           value="{{ old('original_price', $category->original_price ?? '') }}"
                           placeholder="Contoh: 150000"
                           class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                </div>
            </div>

            <!-- Status & Publikasi -->
            <div class="surface-card p-6 space-y-4">
                <h2 class="text-base font-extrabold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <i class="fas fa-sliders-h text-slate-600"></i> Status &amp; Publikasi
                </h2>

                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Warna Badge</label>
                    @php $selectedColor = old('badge_color', $category->badge_color ?? 'blue'); @endphp
                    <select name="badge_color" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40">
                        @foreach(['blue' => 'Biru', 'emerald' => 'Hijau Emerald', 'purple' => 'Ungu', 'amber' => 'Amber', 'rose' => 'Rose', 'indigo' => 'Indigo', 'cyan' => 'Cyan'] as $val => $label)
                            <option value="{{ $val }}" {{ $selectedColor === $val ? 'selected' : '' }}>{{ $label }}</option>
                        @endforeach
                    </select>
                </div>

                <div class="space-y-3 pt-1">
                    <input type="hidden" name="is_active" value="0">
                    <label class="flex items-start gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input type="checkbox" name="is_active" value="1"
                               {{ old('is_active', $isEdit ? $category->is_active : true) ? 'checked' : '' }}
                               class="mt-0.5 rounded border-slate-300 text-blue-600">
                        <span>
                            Event Aktif
                            <span class="block text-[11px] font-normal text-slate-500">Peserta dapat memilih dan mendaftar pada event ini.</span>
                        </span>
                    </label>

                    <input type="hidden" name="is_public" value="0">
                    <label class="flex items-start gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input type="checkbox" name="is_public" value="1"
                               {{ old('is_public', $isEdit ? $category->is_public : true) ? 'checked' : '' }}
                               class="mt-0.5 rounded border-slate-300 text-blue-600">
                        <span>
                            Tampilkan di Halaman Publik
                            <span class="block text-[11px] font-normal text-slate-500">Muncul di halaman <code>/event-webinar</code> &amp; memiliki halaman detail publik.</span>
                        </span>
                    </label>
                </div>
            </div>

            <!-- Actions -->
            <div class="surface-card p-5 space-y-3">
                <button type="submit" class="w-full btn-primary py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2">
                    <i class="fas fa-save"></i> {{ $isEdit ? 'Simpan Perubahan' : 'Publikasikan Seminar / Event' }}
                </button>
                <a href="{{ route('admin.seminar.categories.index') }}" class="w-full py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition">
                    Batal
                </a>
            </div>
        </div>
    </form>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
    const bannerInput = document.getElementById('bannerInput');
    const bannerImg = document.getElementById('bannerPreviewImg');
    const bannerWrapper = document.getElementById('bannerPreviewWrapper');

    if (bannerInput && bannerImg && bannerWrapper) {
        bannerInput.addEventListener('change', function (e) {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (ev) {
                bannerImg.src = ev.target.result;
                bannerWrapper.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        });
    }

    const speakerInput = document.getElementById('speakerPhotoInput');
    const speakerImg = document.getElementById('speakerPreviewImg');

    if (speakerInput && speakerImg) {
        speakerInput.addEventListener('change', function (e) {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (ev) {
                speakerImg.src = ev.target.result;
                speakerImg.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        });
    }
});
</script>
@endsection
