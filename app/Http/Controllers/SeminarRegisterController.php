<?php

namespace App\Http\Controllers;

use App\Models\SeminarCategory;
use App\Models\SeminarProfile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class SeminarRegisterController extends Controller
{
    public function showRegistrationForm()
    {
        if (!Auth::check()) {
            return redirect()->route('login')->with('status', 'Silakan login atau buat akun terlebih dahulu sebelum mendaftar sebagai peserta seminar.');
        }

        /** @var \App\Models\User $user */
        $user = Auth::user();
        $categories = SeminarCategory::active()->orderBy('name')->get();
        $profile = SeminarProfile::where('user_id', $user->id)->first();

        return view('auth.register-seminar', compact('categories', 'user', 'profile'));
    }

    public function register(Request $request)
    {
        if (!Auth::check()) {
            return redirect()->route('login')->with('status', 'Silakan login terlebih dahulu sebelum mendaftar sebagai peserta seminar.');
        }

        /** @var \App\Models\User $user */
        $user = Auth::user();
        $hasActiveCategories = SeminarCategory::active()->exists();
        $isCustom = !$hasActiveCategories || $request->input('seminar_category_id') === 'other';

        $rules = [
            'phone_number' => 'required|string|max:30',
            'institution' => 'required|string|max:255',
            'occupation' => 'required|string|max:100',
            'city' => 'required|string|max:100',
            'notes' => 'nullable|string|max:1000',
        ];

        if ($isCustom) {
            $rules['custom_category_name'] = 'required|string|max:255';
            $rules['seminar_category_id'] = 'nullable|string';
        } else {
            $rules['seminar_category_id'] = 'required|exists:seminar_categories,id';
            $rules['custom_category_name'] = 'nullable|string|max:255';
        }

        $request->validate($rules, [
            'custom_category_name.required' => 'Mohon tuliskan nama kategori seminar atau event yang Anda ikuti.',
            'seminar_category_id.required' => 'Mohon pilih kategori seminar / event terlebih dahulu.',
        ]);

        $categoryId = SeminarCategory::resolveOrCreateFromInput(
            $isCustom ? 'other' : $request->input('seminar_category_id'),
            $request->input('custom_category_name')
        );

        if (in_array($user->role, ['user', 'pending_role', 'seminar_participant', null, ''], true)) {
            $user->update(['role' => 'seminar_participant']);
        }

        SeminarProfile::updateOrCreate(
            ['user_id' => $user->id],
            [
                'seminar_category_id' => $categoryId,
                'phone_number' => $request->phone_number,
                'institution' => $request->institution,
                'occupation' => $request->occupation,
                'city' => $request->city,
                'notes' => $request->notes,
            ]
        );

        return redirect()->route('seminar.dashboard')->with('success', 'Pendaftaran berhasil! Data Anda telah tercatat.');
    }
}
