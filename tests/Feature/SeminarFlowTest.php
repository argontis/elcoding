<?php

namespace Tests\Feature;

use App\Models\SeminarCategory;
use App\Models\SeminarProfile;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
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
        ])->assertRedirect(route('seminar.dashboard'));

        $customCategory = SeminarCategory::where('name', 'Seminar UMKM Go Digital')->first();
        $this->assertNotNull($customCategory);
        $this->assertTrue($customCategory->is_active);

        $this->assertDatabaseHas('seminar_profiles', [
            'user_id' => $user1->id,
            'seminar_category_id' => $customCategory->id,
        ]);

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
}
