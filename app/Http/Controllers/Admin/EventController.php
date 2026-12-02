<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Event;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class EventController extends Controller
{
    private function handleUpload(Request $request, $fieldName, $oldPath = null) {
        if ($request->hasFile($fieldName)) {
            if ($oldPath && Storage::disk('public')->exists(str_replace('storage/', '', $oldPath))) {
                Storage::disk('public')->delete(str_replace('storage/', '', $oldPath));
            }
            
            $file = $request->file($fieldName);
            
            $mime = $file->getMimeType();
            $originalExtension = strtolower($file->getClientOriginalExtension());
            $firstBytes = @file_get_contents($file->getPathname(), false, null, 0, 150);
            $isSvg = ($mime === 'image/svg+xml' || $originalExtension === 'svg' || str_contains($firstBytes, '<svg') || str_contains($firstBytes, '<?xml'));

            if ($isSvg) {
                $originalNameWithoutExt = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
                $filename = time() . '_' . Str::slug($originalNameWithoutExt) . '.svg';
                $path = $file->storeAs('uploads', $filename, 'public');
                return 'storage/' . $path;
            }

            try {
                // Initialize ImageManager with GD driver (Intervention Image v4)
                $manager = new \Intervention\Image\ImageManager(
                    driver: \Intervention\Image\Drivers\Gd\Driver::class
                );
                
                // Read image from temporary upload path
                $image = $manager->decode($file->getPathname());
                
                // Convert to WebP with 80% quality
                $encoded = $image->encodeUsingFileExtension('webp', 80);
                
                // Create filename with .webp extension
                $originalNameWithoutExt = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
                $filename = time() . '_' . \Illuminate\Support\Str::slug($originalNameWithoutExt) . '.webp';
                $path = 'uploads/' . $filename;
                
                // Save to public storage
                \Illuminate\Support\Facades\Storage::disk('public')->put($path, (string) $encoded);
                
                return 'storage/' . $path;
            } catch (\Exception $e) {
                // Fallback to basic upload if image processing fails (e.g. not an image)
                $filename = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('uploads', $filename, 'public');
                return 'storage/' . $path;
            }
        }
        return $oldPath;
    }

    private function deleteFile($path) {
        if ($path && Storage::disk('public')->exists(str_replace('storage/', '', $path))) {
            Storage::disk('public')->delete(str_replace('storage/', '', $path));
        }
    }

    private function getEventTypeSuggestions(): array
    {
        $defaults = [
            'Bootcamp',
            'Webinar',
            'Workshop',
            'Seminar',
            'Talkshow',
            'Pelatihan',
            'Kompetisi',
            'Sharing Session',
        ];

        $existing = Event::query()
            ->whereNotNull('type')
            ->where('type', '!=', '')
            ->distinct()
            ->pluck('type')
            ->all();

        $merged = [];
        $seen = [];
        foreach (array_merge($defaults, $existing) as $type) {
            $trimmed = trim((string) $type);
            $key = mb_strtolower($trimmed);
            if ($trimmed !== '' && !isset($seen[$key])) {
                $seen[$key] = true;
                $merged[] = $trimmed;
            }
        }

        return $merged;
    }

    public function index(Request $request)
    {
        $query = Event::query();
        if ($request->search) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }
        if ($request->type) {
            $query->whereRaw('LOWER(type) = ?', [mb_strtolower(trim($request->type))]);
        }
        $events = $query->latest()->paginate(10)->withQueryString();

        $eventTypes = Event::query()
            ->whereNotNull('type')
            ->where('type', '!=', '')
            ->distinct()
            ->orderBy('type')
            ->pluck('type');

        return view('admin.event.index', compact('events', 'eventTypes'));
    }

    public function create()
    {
        $typeSuggestions = $this->getEventTypeSuggestions();
        return view('admin.event.form', compact('typeSuggestions'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'type' => 'required|string|max:100',
            'title' => 'required|string|max:255',
        ]);

        $data = $request->except('image_file', 'materi_pdf', '_token');
        $data['type'] = trim((string) $request->input('type'));

        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($request->title) . '-' . time();
        }

        if ($request->hasFile('image_file')) {
            $data['image_path'] = $this->handleUpload($request, 'image_file');
        }
        $data['materi_pdf'] = [];

        Event::create($data);
        return redirect('/admin/event')->with('success', 'Event/Webinar berhasil ditambahkan.');
    }

    public function edit($id)
    {
        $data = Event::findOrFail($id);
        $typeSuggestions = $this->getEventTypeSuggestions();
        return view('admin.event.form', compact('data', 'typeSuggestions'));
    }

    public function update(Request $request, $id)
    {
        $event = Event::findOrFail($id);

        $request->validate([
            'type' => 'required|string|max:100',
            'title' => 'required|string|max:255',
        ]);

        $data = $request->except('image_file', 'materi_pdf', '_token', '_method');
        $data['type'] = trim((string) $request->input('type'));

        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($request->title) . '-' . time();
        }

        if ($request->hasFile('image_file')) {
            $data['image_path'] = $this->handleUpload($request, 'image_file', $event->image_path);
        }

        $data['materi_pdf'] = is_array($event->materi_pdf) ? $event->materi_pdf : [];

        $event->update($data);
        return redirect('/admin/event')->with('success', 'Event/Webinar berhasil diperbarui.');
    }

    public function destroy($id)
    {
        $event = Event::findOrFail($id);
        $this->deleteFile($event->image_path);
        $event->delete();
        return redirect('/admin/event')->with('success', 'Event/Webinar berhasil dihapus.');
    }
}
