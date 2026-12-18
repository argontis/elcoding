@extends('admin.layout')

@section('title', 'Calon Klien ICE.CORP - Admin Elcoding')

@section('content')
<div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-2xl font-extrabold text-slate-800">Biodata Calon Klien ICE.CORP</h1>
            <p class="text-slate-500 text-sm mt-1">Rekap data calon klien yang mengisi Form Biodata Online &amp; Onboarding di <code class="text-xs bg-slate-100 px-1.5 py-0.5 rounded">/icecorp/form.html</code>.</p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
            <a href="{{ url('/icecorp/form.html') }}" target="_blank" rel="noopener noreferrer"
               class="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-xs inline-flex items-center gap-2">
                <i class="fas fa-external-link-alt text-amber-600"></i> Buka Form Klien
            </a>
            <a href="{{ route('admin.icecorp-leads.export', request()->query()) }}"
               class="btn-primary px-5 py-2.5 rounded-xl font-bold text-xs inline-flex items-center gap-2">
                <i class="fas fa-file-csv"></i> Ekspor CSV
            </a>
        </div>
    </div>

    @if(session('success'))
        <div class="p-4 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-200 text-sm font-medium">
            <i class="fas fa-check-circle mr-2"></i>{{ session('success') }}
        </div>
    @endif

    <!-- KPI Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="surface-card p-5">
            <p class="text-xs font-semibold text-slate-500">Total Biodata Masuk</p>
            <h3 class="text-2xl font-extrabold text-slate-800 mt-1">{{ $summary['total'] }}</h3>
        </div>
        <div class="surface-card p-5">
            <p class="text-xs font-semibold text-slate-500">Baru / Belum Diproses</p>
            <h3 class="text-2xl font-extrabold text-amber-600 mt-1">{{ $summary['new'] }}</h3>
        </div>
        <div class="surface-card p-5">
            <p class="text-xs font-semibold text-slate-500">Sudah Dihubungi</p>
            <h3 class="text-2xl font-extrabold text-blue-600 mt-1">{{ $summary['contacted'] }}</h3>
        </div>
        <div class="surface-card p-5">
            <p class="text-xs font-semibold text-slate-500">Closing / Klien</p>
            <h3 class="text-2xl font-extrabold text-emerald-600 mt-1">{{ $summary['converted'] }}</h3>
        </div>
    </div>

    <!-- Filter -->
    <div class="surface-card p-5">
        <form action="{{ route('admin.icecorp-leads.index') }}" method="GET" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Cari Calon Klien</label>
                <input type="text" name="search" value="{{ request('search') }}"
                       placeholder="Kode Ref, Nama, Email, WA, Kota..."
                       class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500">
            </div>

            <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Sumber Form</label>
                <select name="source_form" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800">
                    <option value="">Semua Sumber</option>
                    <option value="client_biodata_form" {{ request('source_form') === 'client_biodata_form' ? 'selected' : '' }}>Form Biodata (GForm)</option>
                    <option value="index_onboarding" {{ request('source_form') === 'index_onboarding' ? 'selected' : '' }}>Form Onboarding Index</option>
                </select>
            </div>

            <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Status Follow-Up</label>
                <select name="status" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800">
                    <option value="">Semua Status</option>
                    @foreach(\App\Models\IcecorpClientLead::STATUS_LABELS as $key => $label)
                        <option value="{{ $key }}" {{ request('status') === $key ? 'selected' : '' }}>{{ $label }}</option>
                    @endforeach
                </select>
            </div>

            <div class="flex items-end gap-2">
                <button type="submit" class="btn-primary px-5 py-2 rounded-xl text-xs font-bold flex-1">
                    <i class="fas fa-filter mr-1"></i> Filter
                </button>
                <a href="{{ route('admin.icecorp-leads.index') }}" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold">
                    Reset
                </a>
            </div>
        </form>
    </div>

    <!-- Table -->
    <div class="surface-card overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full modern-table text-left text-xs">
                <thead>
                    <tr>
                        <th class="py-4 px-5">Ref &amp; Waktu</th>
                        <th class="py-4 px-5">Calon Klien &amp; Usaha</th>
                        <th class="py-4 px-5">Kontak</th>
                        <th class="py-4 px-5">Minat Layanan</th>
                        <th class="py-4 px-5">Sumber</th>
                        <th class="py-4 px-5">Status</th>
                        <th class="py-4 px-5 text-center">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    @php
                        $badgeMap = [
                            'new' => 'bg-amber-50 text-amber-700 border border-amber-200',
                            'contacted' => 'bg-blue-50 text-blue-700 border border-blue-200',
                            'qualified' => 'bg-purple-50 text-purple-700 border border-purple-200',
                            'converted' => 'bg-emerald-50 text-emerald-700 border border-emerald-200',
                            'archived' => 'bg-slate-100 text-slate-600 border border-slate-200',
                        ];
                    @endphp
                    @forelse($leads as $lead)
                        <tr>
                            <td class="py-4 px-5 whitespace-nowrap">
                                <span class="font-mono font-bold text-slate-800">{{ $lead->reference_code }}</span>
                                <p class="text-[11px] text-slate-400 mt-0.5">{{ $lead->created_at?->format('d M Y, H:i') }}</p>
                            </td>

                            <td class="py-4 px-5">
                                <p class="font-bold text-slate-800 text-sm">{{ $lead->full_name }}</p>
                                <p class="text-slate-600 mt-0.5">
                                    {{ $lead->company_name ?: '-' }}
                                    @if($lead->business_type)
                                        <span class="text-slate-400">&bull; {{ $lead->business_type }}</span>
                                    @endif
                                </p>
                                @if($lead->city_domicile)
                                    <p class="text-[11px] text-slate-400 mt-0.5">
                                        <i class="fas fa-map-marker-alt mr-1"></i>{{ $lead->city_domicile }}
                                    </p>
                                @endif
                            </td>

                            <td class="py-4 px-5">
                                @if($lead->whatsapp_link)
                                    <a href="{{ $lead->whatsapp_link }}" target="_blank" rel="noopener noreferrer"
                                       class="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline">
                                        <i class="fab fa-whatsapp"></i> {{ $lead->whatsapp }}
                                    </a>
                                @else
                                    <span>{{ $lead->whatsapp }}</span>
                                @endif
                                @if($lead->email)
                                    <p class="text-slate-500 mt-0.5">{{ $lead->email }}</p>
                                @endif
                            </td>

                            <td class="py-4 px-5">
                                @php $services = is_array($lead->interested_services) ? $lead->interested_services : []; @endphp
                                @if(count($services) > 0)
                                    <div class="flex flex-wrap gap-1">
                                        @foreach(array_slice($services, 0, 2) as $srv)
                                            <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold text-[11px]">{{ $srv }}</span>
                                        @endforeach
                                        @if(count($services) > 2)
                                            <span class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 font-semibold text-[11px]">+{{ count($services) - 2 }} lainnya</span>
                                        @endif
                                    </div>
                                @else
                                    <span class="text-slate-400 italic">-</span>
                                @endif
                                @if($lead->preferred_package)
                                    <p class="text-[11px] text-slate-500 mt-1">Paket: <strong>{{ $lead->preferred_package }}</strong></p>
                                @endif
                            </td>

                            <td class="py-4 px-5 whitespace-nowrap">
                                @if($lead->source_form === 'index_onboarding')
                                    <span class="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold text-[11px]">Onboarding Index</span>
                                @else
                                    <span class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 font-semibold text-[11px]">GForm Biodata</span>
                                @endif
                            </td>

                            <td class="py-4 px-5 whitespace-nowrap">
                                <span class="px-2.5 py-1 rounded-full font-bold text-[11px] {{ $badgeMap[$lead->status] ?? 'bg-slate-100 text-slate-700' }}">
                                    {{ $lead->status_label }}
                                </span>
                            </td>

                            <td class="py-4 px-5 text-center whitespace-nowrap">
                                <div class="flex items-center justify-center gap-2">
                                    <a href="{{ route('admin.icecorp-leads.show', $lead->id) }}"
                                       class="px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg font-bold transition inline-flex items-center gap-1"
                                       title="Lihat Detail Biodata">
                                        <i class="fas fa-eye"></i> Detail
                                    </a>
                                    <form action="{{ route('admin.icecorp-leads.destroy', $lead->id) }}" method="POST"
                                          onsubmit="return confirm('Hapus biodata calon klien ini?');" class="inline">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="p-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition" title="Hapus">
                                            <i class="fas fa-trash-alt"></i>
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="7" class="py-10 text-center text-slate-500">
                                Belum ada biodata calon klien ICE.CORP yang masuk.
                            </td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
        <div class="p-4 border-t border-slate-100">
            {{ $leads->links() }}
        </div>
    </div>
</div>
@endsection
