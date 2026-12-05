@extends('admin.layout')

@section('title', 'Seminar & Event - Admin Elcoding')

@section('content')
<div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-2xl font-extrabold text-slate-800">Seminar &amp; Event</h1>
            <p class="text-slate-500 text-sm mt-1">Kelola seminar &amp; event publik lengkap dengan poster, detail materi, harga, WhatsApp konsultasi, dan link Instagram.</p>
        </div>
        <a href="{{ route('admin.seminar.categories.create') }}" class="btn-primary px-5 py-2.5 rounded-xl font-bold text-xs inline-flex items-center gap-2 self-start md:self-auto">
            <i class="fas fa-plus"></i> Tambah Seminar / Event
        </a>
    </div>

    @if(session('success'))
        <div class="p-4 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-200 text-sm font-medium">
            <i class="fas fa-check-circle mr-2"></i>{{ session('success') }}
        </div>
    @endif

    @if($errors->any())
        <div class="p-4 bg-red-50 text-red-700 rounded-2xl border border-red-200 text-sm">
            <ul class="list-disc list-inside space-y-1">
                @foreach($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <div class="surface-card overflow-hidden">
        <div class="overflow-x-auto">
            <table class="modern-table w-full text-left text-xs">
                <thead>
                    <tr>
                        <th class="py-3.5 px-6">Seminar / Event</th>
                        <th class="py-3.5 px-6">Harga &amp; Jadwal</th>
                        <th class="py-3.5 px-6 text-center">Peserta</th>
                        <th class="py-3.5 px-6 text-center">Status &amp; Visibilitas</th>
                        <th class="py-3.5 px-6 text-center">Aksi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                    @php
                        $colorMap = [
                            'blue' => 'bg-blue-50 text-blue-700 border-blue-200',
                            'emerald' => 'bg-emerald-50 text-emerald-700 border-emerald-200',
                            'purple' => 'bg-purple-50 text-purple-700 border-purple-200',
                            'amber' => 'bg-amber-50 text-amber-700 border-amber-200',
                            'rose' => 'bg-rose-50 text-rose-700 border-rose-200',
                            'indigo' => 'bg-indigo-50 text-indigo-700 border-indigo-200',
                            'cyan' => 'bg-cyan-50 text-cyan-700 border-cyan-200',
                        ];
                    @endphp
                    @forelse($categories as $category)
                        @php $badgeClass = $colorMap[$category->badge_color] ?? $colorMap['blue']; @endphp
                        <tr>
                            <td class="py-4 px-6">
                                <div class="flex items-start gap-3.5">
                                    <div class="w-16 h-12 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 flex items-center justify-center">
                                        @if($category->banner_url)
                                            <img src="{{ $category->banner_url }}" alt="{{ $category->name }}" class="w-full h-full object-cover">
                                        @else
                                            <i class="fas fa-calendar-star text-slate-400 text-base"></i>
                                        @endif
                                    </div>
                                    <div class="min-w-0">
                                        <div class="flex flex-wrap items-center gap-1.5 mb-1">
                                            <span class="inline-flex items-center px-2 py-0.5 rounded-md border text-[10px] font-bold {{ $badgeClass }}">
                                                {{ $category->event_type ?: 'Seminar' }}
                                            </span>
                                            <span class="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-semibold">
                                                {{ $category->format ?: 'Online' }}
                                            </span>
                                            @if($category->instagram_url)
                                                <a href="{{ $category->instagram_url }}" target="_blank" rel="noopener noreferrer"
                                                   class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-pink-50 text-pink-600 hover:bg-pink-100 text-[10px] font-bold"
                                                   title="Buka Instagram Event">
                                                    <i class="fab fa-instagram"></i> IG
                                                </a>
                                            @endif
                                        </div>
                                        <p class="font-bold text-slate-800 text-sm">{{ $category->name }}</p>
                                        @if($category->description)
                                            <p class="text-slate-500 text-[11px] line-clamp-2 max-w-md mt-0.5">{{ $category->description }}</p>
                                        @endif
                                    </div>
                                </div>
                            </td>

                            <td class="py-4 px-6 text-slate-600">
                                <div class="font-bold text-slate-800">
                                    {{ $category->formatted_price }}
                                    @if($category->formatted_original_price)
                                        <span class="text-[10px] font-normal line-through text-slate-400 ml-1">{{ $category->formatted_original_price }}</span>
                                    @endif
                                </div>
                                <div class="text-[11px] mt-1">
                                    <i class="fas fa-calendar-day text-slate-400 mr-1"></i>
                                    {{ $category->event_date ? $category->event_date->format('d M Y') : 'Fleksibel' }}
                                    @if($category->event_time)
                                        &bull; {{ $category->event_time }}
                                    @endif
                                </div>
                                <div class="text-[11px] text-slate-500 mt-0.5">
                                    <i class="fas fa-map-marker-alt text-slate-400 mr-1"></i> {{ $category->location ?: 'Online / Offline' }}
                                </div>
                            </td>

                            <td class="py-4 px-6 text-center">
                                <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold">
                                    {{ $category->profiles_count }}@if($category->quota)/{{ $category->quota }}@endif
                                </span>
                            </td>

                            <td class="py-4 px-6 text-center">
                                <div class="flex flex-col items-center gap-1.5">
                                    <form action="{{ route('admin.seminar.categories.toggle', $category->id) }}" method="POST" class="inline">
                                        @csrf
                                        @method('PUT')
                                        <button type="submit" class="px-3 py-1 rounded-full text-[11px] font-bold transition {{ $category->is_active ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' : 'bg-slate-200 text-slate-600 hover:bg-slate-300' }}">
                                            {{ $category->is_active ? 'Aktif' : 'Nonaktif' }}
                                        </button>
                                    </form>
                                    <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold {{ $category->is_public ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700' }}">
                                        {{ $category->is_public ? 'Publik' : 'Privat / Manual' }}
                                    </span>
                                </div>
                            </td>

                            <td class="py-4 px-6 text-center">
                                <div class="flex items-center justify-center gap-2">
                                    @if($category->is_active && $category->is_public)
                                        <a href="{{ route('seminar.event.show', $category->slug) }}" target="_blank" rel="noopener noreferrer"
                                           class="p-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition" title="Lihat Halaman Publik">
                                            <i class="fas fa-external-link-alt"></i>
                                        </a>
                                    @endif
                                    <a href="{{ route('admin.seminar.categories.edit', $category->id) }}"
                                       class="p-2 bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white rounded-lg transition" title="Edit">
                                        <i class="fas fa-edit"></i>
                                    </a>
                                    <form action="{{ route('admin.seminar.categories.destroy', $category->id) }}" method="POST" onsubmit="return confirm('Hapus seminar / event ini?');" class="inline">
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
                            <td colspan="5" class="py-10 text-center text-slate-500">
                                Belum ada seminar atau event. Klik <strong>Tambah Seminar / Event</strong> untuk membuat acara baru.
                            </td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
        <div class="p-4 border-t border-slate-100">
            {{ $categories->links() }}
        </div>
    </div>
</div>
@endsection
