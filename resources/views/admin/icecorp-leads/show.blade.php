@extends('admin.layout')

@section('title', 'Detail Biodata ' . $lead->reference_code . ' - Admin Elcoding')

@section('content')
<div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <a href="{{ route('admin.icecorp-leads.index') }}" class="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-1 mb-2">
                <i class="fas fa-arrow-left"></i> Kembali ke Daftar Calon Klien
            </a>
            <div class="flex flex-wrap items-center gap-3">
                <h1 class="text-2xl font-extrabold text-slate-800">{{ $lead->full_name }}</h1>
                <span class="px-3 py-1 rounded-full bg-slate-900 text-amber-300 font-mono text-xs font-bold">{{ $lead->reference_code }}</span>
                <span class="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold">{{ $lead->status_label }}</span>
            </div>
            <p class="text-slate-500 text-xs mt-1">
                Masuk pada {{ $lead->created_at?->format('d M Y, H:i:s') }} &bull; Sumber: {{ $lead->source_form === 'index_onboarding' ? 'Onboarding Index' : 'GForm Biodata' }} &bull; Bahasa: {{ strtoupper($lead->language) }}
            </p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
            @if($lead->whatsapp_link)
                <a href="{{ $lead->whatsapp_link }}" target="_blank" rel="noopener noreferrer"
                   class="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs inline-flex items-center gap-2 shadow-sm">
                    <i class="fab fa-whatsapp"></i> Chat WhatsApp
                </a>
            @endif
            @if($lead->email)
                <a href="mailto:{{ $lead->email }}"
                   class="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-xs inline-flex items-center gap-2">
                    <i class="fas fa-envelope text-blue-600"></i> Kirim Email
                </a>
            @endif
        </div>
    </div>

    @if(session('success'))
        <div class="p-4 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-200 text-sm font-medium">
            <i class="fas fa-check-circle mr-2"></i>{{ session('success') }}
        </div>
    @endif

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left 2 cols: Full Biodata -->
        <div class="lg:col-span-2 space-y-6">
            <!-- Biodata Pribadi & Kontak -->
            <div class="surface-card p-6">
                <h2 class="text-sm font-extrabold uppercase tracking-wider text-slate-500 mb-4">01. Biodata &amp; Kontak Pribadi</h2>
                <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Nama Lengkap</dt>
                        <dd class="font-bold text-slate-800 mt-0.5">{{ $lead->full_name }}</dd>
                    </div>
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Jabatan / Peran</dt>
                        <dd class="font-medium text-slate-700 mt-0.5">{{ $lead->role_position ?: '-' }}</dd>
                    </div>
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Email</dt>
                        <dd class="font-medium text-slate-700 mt-0.5">{{ $lead->email ?: '-' }}</dd>
                    </div>
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">WhatsApp</dt>
                        <dd class="font-bold text-emerald-700 mt-0.5">{{ $lead->whatsapp }}</dd>
                    </div>
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Kota / Domisili</dt>
                        <dd class="font-medium text-slate-700 mt-0.5">{{ $lead->city_domicile ?: '-' }}</dd>
                    </div>
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Preferensi Dihubungi</dt>
                        <dd class="font-medium text-slate-700 mt-0.5">{{ $lead->preferred_contact_method ?: '-' }}</dd>
                    </div>
                </dl>
            </div>

            <!-- Profil Usaha / Instansi -->
            <div class="surface-card p-6">
                <h2 class="text-sm font-extrabold uppercase tracking-wider text-slate-500 mb-4">02. Profil Usaha / Instansi</h2>
                <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Nama Perusahaan / Brand</dt>
                        <dd class="font-bold text-slate-800 mt-0.5">{{ $lead->company_name ?: '-' }}</dd>
                    </div>
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Skala / Jenis Usaha</dt>
                        <dd class="font-medium text-slate-700 mt-0.5">{{ $lead->business_type ?: '-' }}</dd>
                    </div>
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Bidang Industri</dt>
                        <dd class="font-medium text-slate-700 mt-0.5">{{ $lead->industry_sector ?: '-' }}</dd>
                    </div>
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Website / Media Sosial</dt>
                        <dd class="font-medium text-slate-700 mt-0.5 break-all">{{ $lead->website_or_social ?: '-' }}</dd>
                    </div>
                </dl>
            </div>

            <!-- Minat Layanan & Kebutuhan -->
            <div class="surface-card p-6">
                <h2 class="text-sm font-extrabold uppercase tracking-wider text-slate-500 mb-4">03. Minat Layanan &amp; Kebutuhan</h2>

                <div class="mb-4">
                    <p class="text-xs text-slate-400 font-semibold mb-2">Layanan yang Diminati</p>
                    @php $services = is_array($lead->interested_services) ? $lead->interested_services : []; @endphp
                    @if(count($services) > 0)
                        <div class="flex flex-wrap gap-2">
                            @foreach($services as $srv)
                                <span class="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">{{ $srv }}</span>
                            @endforeach
                        </div>
                    @else
                        <p class="text-sm text-slate-500">-</p>
                    @endif
                </div>

                <dl class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm mb-5">
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Paket Pilihan</dt>
                        <dd class="font-bold text-slate-800 mt-0.5">{{ $lead->preferred_package ?: '-' }}</dd>
                    </div>
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Estimasi Anggaran</dt>
                        <dd class="font-medium text-slate-700 mt-0.5">{{ $lead->estimated_budget ?: '-' }}</dd>
                    </div>
                    <div>
                        <dt class="text-xs text-slate-400 font-semibold">Target Waktu Mulai</dt>
                        <dd class="font-medium text-slate-700 mt-0.5">{{ $lead->target_timeline ?: '-' }}</dd>
                    </div>
                </dl>

                <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <p class="text-xs text-slate-400 font-semibold mb-1.5">Ringkasan Kebutuhan / Tujuan</p>
                    <p class="text-sm text-slate-800 whitespace-pre-line leading-relaxed">{{ $lead->needs_summary }}</p>
                </div>

                @if(is_array($lead->extra_payload) && count($lead->extra_payload) > 0)
                    <div class="mt-5 pt-5 border-t border-slate-100">
                        <p class="text-xs text-slate-400 font-semibold mb-3">Data Tambahan Onboarding</p>
                        <dl class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            @foreach($lead->extra_payload as $k => $v)
                                @if(!is_null($v) && $v !== '')
                                    <div class="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                        <dt class="font-bold text-slate-500 uppercase">{{ str_replace('_', ' ', $k) }}</dt>
                                        <dd class="text-slate-800 mt-1 break-words">{{ is_array($v) ? json_encode($v) : $v }}</dd>
                                    </div>
                                @endif
                            @endforeach
                        </dl>
                    </div>
                @endif
            </div>
        </div>

        <!-- Right col: Status & Notes -->
        <div class="space-y-6">
            <div class="surface-card p-6">
                <h2 class="text-sm font-extrabold uppercase tracking-wider text-slate-500 mb-4">Tindak Lanjut Admin</h2>
                <form action="{{ route('admin.icecorp-leads.updateStatus', $lead->id) }}" method="POST" class="space-y-4">
                    @csrf
                    @method('PUT')

                    <div>
                        <label for="status" class="block text-xs font-bold text-slate-700 mb-1.5">Status Follow-Up</label>
                        <select name="status" id="status" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800">
                            @foreach(\App\Models\IcecorpClientLead::STATUS_LABELS as $key => $label)
                                <option value="{{ $key }}" {{ $lead->status === $key ? 'selected' : '' }}>{{ $label }}</option>
                            @endforeach
                        </select>
                    </div>

                    <div>
                        <label for="admin_notes" class="block text-xs font-bold text-slate-700 mb-1.5">Catatan Internal Tim</label>
                        <textarea name="admin_notes" id="admin_notes" rows="5"
                                  placeholder="Catat hasil follow-up, penawaran harga, atau jadwal meeting..."
                                  class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800">{{ old('admin_notes', $lead->admin_notes) }}</textarea>
                    </div>

                    <button type="submit" class="btn-primary w-full py-2.5 rounded-xl text-xs font-bold">
                        <i class="fas fa-save mr-1"></i> Simpan Perubahan
                    </button>
                </form>
            </div>

            <div class="surface-card p-6 text-xs text-slate-500 space-y-2">
                <h3 class="font-extrabold uppercase tracking-wider text-slate-400">Metadata Rekaman</h3>
                <p><strong>Sumber Referensi:</strong> {{ $lead->referral_source ?: '-' }}</p>
                <p><strong>Persetujuan Kontak:</strong> {{ $lead->consent_contact ? 'Ya' : 'Tidak' }}</p>
                <p><strong>Alamat IP:</strong> {{ $lead->ip_address ?: '-' }}</p>
                <p class="break-words"><strong>User Agent:</strong> {{ $lead->user_agent ?: '-' }}</p>
            </div>
        </div>
    </div>
</div>
@endsection
