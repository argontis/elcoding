<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SeminarCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class SeminarCategoryController extends Controller
{
    public function index()
    {
        $categories = SeminarCategory::withCount('profiles')
            ->latest()
            ->paginate(15);

        return view('admin.seminar.categories.index', compact('categories'));
    }

    public function create()
    {
        return view('admin.seminar.categories.form');
    }

    public function store(Request $request)
    {
        $this->normalizeInputs($request);
        $validated = $this->validatePayload($request);

        $bannerPath = $request->hasFile('banner')
            ? $request->file('banner')->store('seminar-events/banners', 'public')
            : null;
        $speakerPhotoPath = $request->hasFile('speaker_photo')
            ? $request->file('speaker_photo')->store('seminar-events/speakers', 'public')
            : null;

        SeminarCategory::create([
            'name' => $validated['name'],
            'slug' => $this->generateUniqueSlug($validated['name']),
            'event_type' => trim((string) ($validated['event_type'] ?? '')) ?: 'Seminar',
            'format' => $validated['format'] ?? 'Online',
            'description' => $validated['description'] ?? null,
            'full_description' => $this->sanitizeRichHtml($validated['full_description'] ?? null),
            'event_date' => $validated['event_date'] ?? null,
            'event_time' => $validated['event_time'] ?? null,
            'location' => $validated['location'] ?? null,
            'price' => (int) ($validated['price'] ?? 0),
            'original_price' => isset($validated['original_price']) && $validated['original_price'] !== '' ? (int) $validated['original_price'] : null,
            'quota' => isset($validated['quota']) && $validated['quota'] !== '' ? (int) $validated['quota'] : null,
            'registration_deadline' => $validated['registration_deadline'] ?? null,
            'speaker_name' => $validated['speaker_name'] ?? null,
            'speaker_title' => $validated['speaker_title'] ?? null,
            'speaker_photo_path' => $speakerPhotoPath,
            'banner_path' => $bannerPath,
            'highlights' => $this->parseHighlights($request),
            'payment_info' => $validated['payment_info'] ?? null,
            'instagram_url' => $validated['instagram_url'] ?? null,
            'whatsapp_contact' => $validated['whatsapp_contact'] ?? null,
            'whatsapp_message' => $validated['whatsapp_message'] ?? null,
            'badge_color' => $validated['badge_color'] ?? 'blue',
            'is_active' => $request->boolean('is_active', true),
            'is_public' => $request->boolean('is_public', true),
        ]);

        return redirect()->route('admin.seminar.categories.index')->with('success', 'Seminar / Event berhasil ditambahkan.');
    }

    public function edit($id)
    {
        $category = SeminarCategory::findOrFail($id);

        return view('admin.seminar.categories.form', compact('category'));
    }

    public function update(Request $request, $id)
    {
        $category = SeminarCategory::findOrFail($id);

        $this->normalizeInputs($request);
        $validated = $this->validatePayload($request);

        $slug = $category->name === $validated['name']
            ? $category->slug
            : $this->generateUniqueSlug($validated['name'], $category->id);

        $bannerPath = $category->banner_path;
        if ($request->boolean('remove_banner') && $bannerPath) {
            $this->deletePublicFile($bannerPath);
            $bannerPath = null;
        }
        if ($request->hasFile('banner')) {
            $this->deletePublicFile($bannerPath);
            $bannerPath = $request->file('banner')->store('seminar-events/banners', 'public');
        }

        $speakerPhotoPath = $category->speaker_photo_path;
        if ($request->boolean('remove_speaker_photo') && $speakerPhotoPath) {
            $this->deletePublicFile($speakerPhotoPath);
            $speakerPhotoPath = null;
        }
        if ($request->hasFile('speaker_photo')) {
            $this->deletePublicFile($speakerPhotoPath);
            $speakerPhotoPath = $request->file('speaker_photo')->store('seminar-events/speakers', 'public');
        }

        $category->update([
            'name' => $validated['name'],
            'slug' => $slug,
            'event_type' => trim((string) ($validated['event_type'] ?? '')) ?: ($category->event_type ?: 'Seminar'),
            'format' => $validated['format'] ?? ($category->format ?: 'Online'),
            'description' => $validated['description'] ?? null,
            'full_description' => $this->sanitizeRichHtml($validated['full_description'] ?? null),
            'event_date' => $validated['event_date'] ?? null,
            'event_time' => $validated['event_time'] ?? null,
            'location' => $validated['location'] ?? null,
            'price' => (int) ($validated['price'] ?? 0),
            'original_price' => isset($validated['original_price']) && $validated['original_price'] !== '' ? (int) $validated['original_price'] : null,
            'quota' => isset($validated['quota']) && $validated['quota'] !== '' ? (int) $validated['quota'] : null,
            'registration_deadline' => $validated['registration_deadline'] ?? null,
            'speaker_name' => $validated['speaker_name'] ?? null,
            'speaker_title' => $validated['speaker_title'] ?? null,
            'speaker_photo_path' => $speakerPhotoPath,
            'banner_path' => $bannerPath,
            'highlights' => $this->parseHighlights($request),
            'payment_info' => $validated['payment_info'] ?? null,
            'instagram_url' => $validated['instagram_url'] ?? null,
            'whatsapp_contact' => $validated['whatsapp_contact'] ?? null,
            'whatsapp_message' => $validated['whatsapp_message'] ?? null,
            'badge_color' => $validated['badge_color'] ?? 'blue',
            'is_active' => $request->has('is_active') ? $request->boolean('is_active') : $category->is_active,
            'is_public' => $request->has('is_public') ? $request->boolean('is_public') : $category->is_public,
        ]);

        return redirect()->route('admin.seminar.categories.index')->with('success', 'Seminar / Event berhasil diperbarui.');
    }

    public function toggleActive($id)
    {
        $category = SeminarCategory::findOrFail($id);
        $category->update(['is_active' => ! $category->is_active]);

        return redirect()->route('admin.seminar.categories.index')->with('success', 'Status seminar / event berhasil diperbarui.');
    }

    public function destroy($id)
    {
        $category = SeminarCategory::findOrFail($id);
        $this->deletePublicFile($category->banner_path);
        $this->deletePublicFile($category->speaker_photo_path);
        $category->delete();

        return redirect()->route('admin.seminar.categories.index')->with('success', 'Seminar / Event berhasil dihapus.');
    }

    private function normalizeInputs(Request $request): void
    {
        $merge = [];

        if ($request->has('price')) {
            $digits = preg_replace('/\D+/', '', (string) $request->input('price'));
            $merge['price'] = $digits === '' ? 0 : (int) $digits;
        }

        if ($request->has('original_price')) {
            $digits = preg_replace('/\D+/', '', (string) $request->input('original_price'));
            $merge['original_price'] = $digits === '' ? null : (int) $digits;
        }

        if ($request->has('quota')) {
            $digits = preg_replace('/\D+/', '', (string) $request->input('quota'));
            $merge['quota'] = $digits === '' ? null : (int) $digits;
        }

        if ($request->has('instagram_url')) {
            $ig = trim((string) $request->input('instagram_url'));
            if ($ig === '') {
                $merge['instagram_url'] = null;
            } elseif (str_starts_with($ig, '@')) {
                $merge['instagram_url'] = 'https://instagram.com/' . ltrim($ig, '@');
            } elseif (preg_match('/^(www\.)?instagram\.com\//i', $ig)) {
                $merge['instagram_url'] = 'https://' . $ig;
            } else {
                $merge['instagram_url'] = $ig;
            }
        }

        foreach (['event_date', 'registration_deadline'] as $dateField) {
            if ($request->has($dateField) && trim((string) $request->input($dateField)) === '') {
                $merge[$dateField] = null;
            }
        }

        if ($merge !== []) {
            $request->merge($merge);
        }
    }

    private function validatePayload(Request $request): array
    {
        return $request->validate([
            'name' => 'required|string|max:255',
            'event_type' => 'nullable|string|max:60',
            'format' => 'nullable|string|in:Online,Offline,Hybrid',
            'description' => 'nullable|string|max:1000',
            'full_description' => 'nullable|string|max:50000',
            'event_date' => 'nullable|date',
            'event_time' => 'nullable|string|max:100',
            'location' => 'nullable|string|max:255',
            'price' => 'nullable|integer|min:0',
            'original_price' => 'nullable|integer|min:0',
            'quota' => 'nullable|integer|min:1',
            'registration_deadline' => 'nullable|date',
            'speaker_name' => 'nullable|string|max:255',
            'speaker_title' => 'nullable|string|max:255',
            'highlights_text' => 'nullable|string|max:5000',
            'payment_info' => 'nullable|string|max:5000',
            'instagram_url' => 'nullable|url:http,https|max:500',
            'whatsapp_contact' => 'nullable|string|max:30',
            'whatsapp_message' => 'nullable|string|max:1000',
            'badge_color' => 'nullable|string|in:blue,emerald,purple,amber,rose,indigo,cyan',
            'banner' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'speaker_photo' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:3072',
        ]);
    }

    private function sanitizeRichHtml(?string $html): ?string
    {
        if ($html === null) {
            return null;
        }

        $clean = preg_replace('/<(script|style|iframe|object|embed)\b[^>]*>.*?<\/\1>/is', '', $html) ?? '';
        $clean = preg_replace('/\son\w+\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>]+)/i', '', $clean) ?? '';
        $clean = preg_replace('/(href|src)\s*=\s*(["\'])\s*javascript:[^"\']*\2/i', '$1="#"', $clean) ?? '';
        $clean = trim($clean);

        if (trim(strip_tags($clean, '<img>')) === '') {
            return null;
        }

        return $clean;
    }

    private function parseHighlights(Request $request): ?array
    {
        if ($request->has('highlights') && is_array($request->input('highlights'))) {
            $items = array_values(array_filter(array_map('trim', $request->input('highlights'))));

            return $items !== [] ? $items : null;
        }

        $text = (string) $request->input('highlights_text', '');
        $lines = preg_split('/\r\n|\r|\n/', $text) ?: [];
        $items = array_values(array_filter(array_map('trim', $lines), fn ($line) => $line !== ''));

        return $items !== [] ? $items : null;
    }

    private function deletePublicFile(?string $path): void
    {
        if (! $path) {
            return;
        }

        $rel = ltrim(str_replace('\\', '/', $path), '/');
        if (str_starts_with($rel, 'storage/')) {
            $rel = substr($rel, strlen('storage/'));
        }

        if ($rel !== '' && Storage::disk('public')->exists($rel)) {
            Storage::disk('public')->delete($rel);
        }
    }

    private function generateUniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name) ?: 'seminar';
        $slug = $base;
        $counter = 2;

        while (
            SeminarCategory::where('slug', $slug)
                ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = $base . '-' . $counter++;
        }

        return $slug;
    }
}
