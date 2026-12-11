<?php

namespace Tests\Feature;

use App\Models\SeminarCategory;
use App\Models\SeminarProfile;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SeminarFlowTest extends TestCase
{
    use RefreshDatabase;

    public function test_basic_registration_redirects_to_role_selection_with_pending_role(): void
    {
        $response = $this->post('/register', [
            'name' => 'Budi Santoso',
            'email' => 'budi@example.com',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ]);

        $response->assertRedirect(route('register.choose-role'));

        $user = User::where('email', 'budi@example.com')->first();
        $this->assertNotNull($user);
        $this->assertSame('pending_role', $user->role);

        $this->actingAs($user)
            ->get(route('register.choose-role'))
            ->assertOk()
            ->assertSee('Magang / Training (PKL)')
            ->assertSee('Peserta Seminar');
    }

    public function test_pending_role_user_can_choose_pkl_and_upgrade_to_pkl_student(): void
    {
        $user = User::factory()->create(['role' => 'pending_role']);

        $response = $this->actingAs($user)->post(route('register.pkl.store'), [
            'division' => 'Web Development',
            'institution' => 'SMK Negeri 1',
            'major' => 'RPL',
            'student_id_number' => '12345',
            'phone_number' => '081234567890',
            'start_date' => '2026-11-28',
            'end_date' => '2027-02-28',
            'address' => 'Bekasi',
        ]);

        $response->assertRedirect(route('pkl.dashboard'));
        $this->assertSame('pkl_student', $user->fresh()->role);
        $this->assertDatabaseHas('pkl_profiles', [
            'user_id' => $user->id,
            'division' => 'Web Development',
        ]);
    }

    public function test_seminar_registration_with_admin_category_shows_promo_notice_on_dashboard(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin)->post(route('admin.seminar.categories.store'), [
            'name' => 'Seminar AI Bisnis',
            'description' => 'Pembahasan AI untuk bisnis',
            'location' => 'Zoom',
            'badge_color' => 'emerald',
            'is_active' => '1',
        ])->assertRedirect(route('admin.seminar.categories.index'));

        $catAi = SeminarCategory::where('name', 'Seminar AI Bisnis')->firstOrFail();

        $participant = User::factory()->create([
            'role' => 'pending_role',
            'name' => 'Siti Aminah',
            'email' => 'siti@example.com',
        ]);

        $this->actingAs($participant)->get(route('register.seminar'))
            ->assertOk()
            ->assertSee('Seminar AI Bisnis')
            ->assertSee('Lainnya / Event Belum Ada di Daftar');

        $this->actingAs($participant)->post(route('register.seminar.store'), [
            'seminar_category_id' => (string) $catAi->id,
            'phone_number' => '081298765432',
            'institution' => 'Universitas Merdeka',
            'occupation' => 'Mahasiswa',
            'city' => 'Jakarta',
            'notes' => 'Ingin belajar integrasi AI',
            'payment_proof' => UploadedFile::fake()->create('bukti.pdf', 100, 'application/pdf'),
        ])->assertRedirect(route('seminar.dashboard'));

        $participant->refresh();
        $this->assertSame('seminar_participant', $participant->role);

        $profile = SeminarProfile::where('user_id', $participant->id)->firstOrFail();
        $this->assertSame($catAi->id, $profile->seminar_category_id);

        $this->actingAs($participant)->get(route('seminar.dashboard'))
            ->assertOk()
            ->assertSee('Nantikan promo -promo dan diskon menarik')
            ->assertSee('Siti Aminah')
            ->assertSee('Seminar AI Bisnis')
            ->assertSee('081298765432')
            ->assertSee('Universitas Merdeka');

        // Admin sees participant and can log contact
        $this->actingAs($admin)->get(route('admin.seminar.participants.index', ['seminar_category_id' => $catAi->id]))
            ->assertOk()
            ->assertSee('Siti Aminah')
            ->assertSee('Seminar AI Bisnis');

        $contactRes = $this->actingAs($admin)->postJson(route('admin.seminar.participants.contact', $profile->id), [
            'channel' => 'whatsapp',
            'message' => 'Halo Siti, terima kasih sudah mendaftar.',
        ]);

        $contactRes->assertOk()->assertJson(['success' => true]);
        $this->assertStringContainsString('https://wa.me/6281298765432', $contactRes->json('launch_url'));
        $this->assertDatabaseHas('seminar_contact_logs', [
            'seminar_profile_id' => $profile->id,
            'channel' => 'whatsapp',
        ]);
    }

    public function test_participant_can_create_custom_category_and_reuse_it_case_insensitively(): void
    {
        SeminarCategory::create([
            'name' => 'Seminar Karir IT',
            'slug' => 'seminar-karir-it',
            'is_active' => true,
        ]);

        $user1 = User::factory()->create(['role' => 'pending_role', 'name' => 'Andi Wijaya']);
        $user2 = User::factory()->create(['role' => 'pending_role', 'name' => 'Dewi Lestari']);

        // User 1 enters a custom seminar category
        $this->actingAs($user1)->post(route('register.seminar.store'), [
            'seminar_category_id' => 'other',
            'custom_category_name' => 'Seminar UMKM Go Digital',
            'phone_number' => '081111111111',
            'institution' => 'UMKM Berkah',
            'occupation' => 'Wirausaha / UMKM',
            'city' => 'Tegal',
            'payment_proof' => UploadedFile::fake()->create('bukti.pdf', 100, 'application/pdf'),
        ])->assertRedirect(route('seminar.dashboard'));

        $customCategory = SeminarCategory::where('name', 'Seminar UMKM Go Digital')->first();
        $this->assertNotNull($customCategory);
        $this->assertTrue($customCategory->is_active);
        $this->assertFalse($customCategory->is_public);
        $this->get('/event-webinar')->assertDontSee('Seminar UMKM Go Digital');
        $this->get(route('seminar.event.show', $customCategory->slug))->assertNotFound();

        $this->assertDatabaseHas('seminar_profiles', [
            'user_id' => $user1->id,
            'seminar_category_id' => $customCategory->id,
        ]);

        $user1->refresh();
        $this->actingAs($user1)->get(route('seminar.dashboard'))
            ->assertOk()
            ->assertSee('Nantikan promo -promo dan diskon menarik')
            ->assertSee('Seminar UMKM Go Digital');

        // User 2 types the same category with different casing -> reuses existing category
        $this->actingAs($user2)->post(route('register.seminar.store'), [
            'seminar_category_id' => 'other',
            'custom_category_name' => '  seminar umkm go digital ',
            'phone_number' => '082222222222',
            'institution' => 'Toko Jaya',
            'occupation' => 'Wirausaha / UMKM',
            'city' => 'Bekasi',
            'payment_proof' => UploadedFile::fake()->create('bukti.pdf', 100, 'application/pdf'),
        ])->assertRedirect(route('seminar.dashboard'));

        $this->assertSame(1, SeminarCategory::whereRaw('LOWER(name) = ?', ['seminar umkm go digital'])->count());
        $this->assertDatabaseHas('seminar_profiles', [
            'user_id' => $user2->id,
            'seminar_category_id' => $customCategory->id,
        ]);

        // Admin sees the newly created category in admin categories list
        $admin = User::factory()->create(['role' => 'admin']);
        $this->actingAs($admin)->get(route('admin.seminar.categories.index'))
            ->assertOk()
            ->assertSee('Seminar UMKM Go Digital');
    }

    public function test_custom_category_name_is_required_when_other_is_selected(): void
    {
        $cat = SeminarCategory::create([
            'name' => 'Workshop Laravel',
            'slug' => 'workshop-laravel',
            'is_active' => true,
        ]);

        $user = User::factory()->create(['role' => 'pending_role']);

        $response = $this->actingAs($user)->post(route('register.seminar.store'), [
            'seminar_category_id' => 'other',
            'custom_category_name' => '',
            'phone_number' => '081234567890',
            'institution' => 'Kampus A',
            'occupation' => 'Mahasiswa',
            'city' => 'Jakarta',
        ]);

        $response->assertSessionHasErrors('custom_category_name');
        $this->assertSame('pending_role', $user->fresh()->role);
    }

    public function test_guest_can_register_for_an_event_with_payment_proof_and_is_logged_in(): void
    {
        Storage::fake('local');
        $category = SeminarCategory::create([
            'name' => 'Seminar Satu Hari',
            'slug' => 'seminar-satu-hari',
            'description' => 'Event satu kali.',
            'is_active' => true,
        ]);

        $this->get(route('seminar.event.show', $category->slug))
            ->assertOk()
            ->assertSee('Seminar Satu Hari')
            ->assertSee(route('register.seminar', ['seminar_category_id' => $category->id]));

        $response = $this->post(route('register.seminar.store'), [
            'name' => 'Rina Peserta',
            'email' => 'rina@example.com',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'seminar_category_id' => (string) $category->id,
            'phone_number' => '081234567890',
            'institution' => 'Kampus A',
            'occupation' => 'Mahasiswa',
            'city' => 'Jakarta',
            'payment_proof' => UploadedFile::fake()->create('bukti.pdf', 100, 'application/pdf'),
        ]);

        $response->assertRedirect(route('seminar.dashboard'));
        $participant = User::where('email', 'rina@example.com')->firstOrFail();
        $this->assertAuthenticatedAs($participant);
        $this->assertSame('seminar_participant', $participant->role);

        $profile = SeminarProfile::where('user_id', $participant->id)->firstOrFail();
        $this->assertSame($category->id, $profile->seminar_category_id);
        $this->assertNotNull($profile->payment_proof_path);
        Storage::disk('local')->assertExists($profile->payment_proof_path);

        $admin = User::factory()->create(['role' => 'admin']);
        $this->actingAs($admin)
            ->get(route('admin.seminar.participants.payment-proof', $profile->id))
            ->assertOk();

        $this->actingAs($admin)
            ->get(route('admin.seminar.participants.payment-proof', [$profile->id, 'inline' => 1]))
            ->assertOk();

        $this->actingAs($participant)
            ->get(route('seminar.dashboard'))
            ->assertOk()
            ->assertSee('Bukti Pembayaran Terunggah')
            ->assertSee('Seminar Satu Hari');
    }

    public function test_guest_can_view_seminar_registration_form_with_preselected_event(): void
    {
        $category = SeminarCategory::create([
            'name' => 'Workshop Laravel Modern',
            'slug' => 'workshop-laravel-modern',
            'event_type' => 'Workshop',
            'format' => 'Online',
            'price' => 75000,
            'event_time' => '19:00 - 21:00 WIB',
            'location' => 'Zoom Meeting',
            'payment_info' => 'Transfer BCA 1234567890 a.n. Elcoding',
            'is_active' => true,
            'is_public' => true,
        ]);

        $this->get(route('register.seminar', ['seminar_category_id' => $category->id]))
            ->assertOk()
            ->assertSee('Workshop Laravel Modern')
            ->assertSee('Rp 75.000')
            ->assertSee('Transfer BCA 1234567890 a.n. Elcoding')
            ->assertSee('name="payment_proof"', false);
    }

    public function test_admin_can_create_and_edit_rich_seminar_event_with_banner_and_instagram(): void
    {
        Storage::fake('public');
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin)
            ->get(route('admin.seminar.categories.create'))
            ->assertOk()
            ->assertSee('Tambah Seminar / Event Baru');

        $banner = UploadedFile::fake()->image('poster.png', 1200, 675);
        $speakerPhoto = UploadedFile::fake()->image('speaker.jpg', 400, 400);

        $this->actingAs($admin)->post(route('admin.seminar.categories.store'), [
            'name' => 'Seminar Nasional AI & Karir 2026',
            'event_type' => 'Seminar',
            'format' => 'Hybrid',
            'description' => 'Kupas tuntas peluang karir AI bersama praktisi.',
            'full_description' => '<p>Materi lengkap AI praktis untuk mahasiswa dan profesional.</p>',
            'event_date' => '2026-12-20',
            'event_time' => '09:00 - 12:00 WIB',
            'location' => 'Aula Utama & Zoom',
            'price' => '99000',
            'original_price' => '199000',
            'quota' => '150',
            'registration_deadline' => '2026-12-18',
            'speaker_name' => 'Rizky Pratama',
            'speaker_title' => 'Lead AI Engineer',
            'speaker_photo' => $speakerPhoto,
            'banner' => $banner,
            'highlights_text' => "E-Certificate Resmi\nRekaman Video Materi\nGrup Komunitas",
            'payment_info' => 'Transfer ke Bank Mandiri 9876543210 a.n. Elcoding.',
            'instagram_url' => '@elcoding.id',
            'whatsapp_contact' => '081234567890',
            'badge_color' => 'blue',
            'is_active' => '1',
            'is_public' => '1',
        ])->assertRedirect(route('admin.seminar.categories.index'));

        $event = SeminarCategory::where('name', 'Seminar Nasional AI & Karir 2026')->firstOrFail();
        $this->assertSame('https://instagram.com/elcoding.id', $event->instagram_url);
        $this->assertSame(99000, $event->price);
        $this->assertSame(199000, $event->original_price);
        $this->assertSame(['E-Certificate Resmi', 'Rekaman Video Materi', 'Grup Komunitas'], $event->highlights);
        $this->assertNotNull($event->banner_path);
        $this->assertNotNull($event->speaker_photo_path);
        Storage::disk('public')->assertExists($event->banner_path);
        Storage::disk('public')->assertExists($event->speaker_photo_path);

        $this->get(route('seminar.media', ['path' => $event->banner_path]))->assertOk();

        $catalogResponse = $this->get('/event-webinar');
        $catalogResponse->assertOk()
            ->assertSee('Seminar Nasional AI & Karir 2026')
            ->assertSee('Rp 99.000')
            ->assertSee('https://instagram.com/elcoding.id')
            ->assertSee(route('seminar.event.show', $event->slug))
            ->assertSee('seminar-showcase')
            ->assertDontSee('bg-slate-50 px-5 pb-12');

        $detailResponse = $this->get(route('seminar.event.show', $event->slug));
        $detailResponse->assertOk()
            ->assertSee('Seminar Nasional AI & Karir 2026')
            ->assertSee('Materi lengkap AI praktis untuk mahasiswa dan profesional.')
            ->assertSee('Rizky Pratama')
            ->assertSee('E-Certificate Resmi')
            ->assertSee('Transfer ke Bank Mandiri 9876543210 a.n. Elcoding.')
            ->assertSee('https://instagram.com/elcoding.id')
            ->assertSee('https://wa.me/6281234567890')
            ->assertSee(route('register.seminar', ['seminar_category_id' => $event->id]))
            ->assertDontSee('bg-slate-50 py-16');

        $this->actingAs($admin)
            ->get(route('admin.seminar.categories.edit', $event->id))
            ->assertOk()
            ->assertSee('Edit Seminar / Event');

        $this->actingAs($admin)->put(route('admin.seminar.categories.update', $event->id), [
            'name' => 'Seminar Nasional AI & Karir 2026 Edisi 2',
            'event_type' => 'Webinar',
            'format' => 'Online',
            'price' => '0',
            'instagram_url' => 'https://instagram.com/p/C12345',
            'is_active' => '1',
            'is_public' => '1',
        ])->assertRedirect(route('admin.seminar.categories.index'));

        $event->refresh();
        $this->assertSame('Seminar Nasional AI & Karir 2026 Edisi 2', $event->name);
        $this->assertSame(0, $event->price);
        $this->assertSame('Gratis', $event->formatted_price);
        $this->assertSame('https://instagram.com/p/C12345', $event->instagram_url);
    }

    public function test_seminar_registration_requires_a_payment_proof(): void
    {
        $category = SeminarCategory::create([
            'name' => 'Seminar Berbayar',
            'slug' => 'seminar-berbayar',
            'price' => 50000,
            'is_active' => true,
        ]);

        $this->post(route('register.seminar.store'), [
            'name' => 'Calon Peserta',
            'email' => 'calon@example.com',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'seminar_category_id' => (string) $category->id,
            'phone_number' => '081234567890',
            'institution' => 'Kampus A',
            'occupation' => 'Mahasiswa',
            'city' => 'Jakarta',
        ])->assertSessionHasErrors('payment_proof');

        $this->assertDatabaseMissing('users', ['email' => 'calon@example.com']);
    }

    public function test_guest_can_register_for_free_seminar_without_payment_proof_and_is_logged_in(): void
    {
        $category = SeminarCategory::create([
            'name' => 'Seminar Gratis Terbuka',
            'slug' => 'seminar-gratis-terbuka',
            'price' => 0,
            'is_active' => true,
            'is_public' => true,
        ]);

        $this->get(route('seminar.event.show', $category->slug))
            ->assertOk()
            ->assertSee('Daftar Gratis Sekarang')
            ->assertDontSee('Upload Bukti Bayar');

        $this->get(route('register.seminar', ['seminar_category_id' => $category->id]))
            ->assertOk()
            ->assertSee('Apakah Anda ingin login terlebih dahulu?');

        $response = $this->post(route('register.seminar.store'), [
            'name' => 'Dina Gratis',
            'email' => 'dina.gratis@example.com',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'seminar_category_id' => (string) $category->id,
            'phone_number' => '081234567899',
            'institution' => 'Kampus B',
            'occupation' => 'Mahasiswa',
            'city' => 'Bandung',
        ]);

        $response->assertRedirect(route('seminar.dashboard'));

        $participant = User::where('email', 'dina.gratis@example.com')->firstOrFail();
        $this->assertAuthenticatedAs($participant);
        $this->assertSame('seminar_participant', $participant->role);

        $profile = SeminarProfile::where('user_id', $participant->id)->firstOrFail();
        $this->assertSame($category->id, $profile->seminar_category_id);
        $this->assertNull($profile->payment_proof_path);

        $this->actingAs($participant)
            ->get(route('seminar.dashboard'))
            ->assertOk()
            ->assertSee('Event Gratis')
            ->assertSee('Seminar Gratis Terbuka');
    }
}
