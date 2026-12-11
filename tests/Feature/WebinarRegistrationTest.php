<?php

namespace Tests\Feature;

use App\Models\EventOrder;
use App\Models\SeminarCategory;
use App\Models\SeminarProfile;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class WebinarRegistrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_sees_login_prompt_and_no_payment_proof_for_free_webinar(): void
    {
        $this->get('/daftar-event?webinar=ai-engineer')
            ->assertOk()
            ->assertSee('Apakah Anda ingin login terlebih dahulu?')
            ->assertSee('GRATIS')
            ->assertDontSee('name="payment_proof"', false);

        $this->get('/pendaftaran-webinar?webinar=cloud-backend')
            ->assertOk()
            ->assertSee('Apakah Anda ingin login terlebih dahulu?')
            ->assertSee('Modern Cloud &amp; Microservices', false)
            ->assertDontSee('name="payment_proof"', false);
    }

    public function test_guest_can_register_for_free_webinar_and_account_is_created_automatically(): void
    {
        $response = $this->post('/daftar-event', [
            'event_type' => 'webinar',
            'event_key' => 'ai-engineer',
            'event_name' => 'AI & Machine Learning Essentials',
            'amount' => '0',
            'nama' => 'Rafi Pratama',
            'email' => 'rafi@example.com',
            'whatsapp' => '081234567890',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ]);

        $response->assertRedirect(route('seminar.dashboard'));

        $user = User::where('email', 'rafi@example.com')->firstOrFail();
        $this->assertAuthenticatedAs($user);
        $this->assertSame('Rafi Pratama', $user->name);
        $this->assertSame('seminar_participant', $user->role);

        $profile = SeminarProfile::where('user_id', $user->id)->firstOrFail();
        $this->assertSame('081234567890', $profile->phone_number);
        $this->assertNull($profile->payment_proof_path);

        $this->assertDatabaseHas('event_orders', [
            'user_email' => 'rafi@example.com',
            'amount' => 0,
            'status' => 'paid',
        ]);
    }

    public function test_guest_can_register_via_pendaftaran_webinar_post_route(): void
    {
        $response = $this->post('/pendaftaran-webinar', [
            'event_type' => 'webinar',
            'event_key' => 'web-security',
            'nama' => 'Tania Putri',
            'email' => 'tania@example.com',
            'whatsapp' => '081299998888',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ]);

        $response->assertRedirect(route('seminar.dashboard'));

        $user = User::where('email', 'tania@example.com')->firstOrFail();
        $this->assertAuthenticatedAs($user);
        $this->assertDatabaseHas('event_orders', [
            'user_email' => 'tania@example.com',
            'status' => 'paid',
        ]);
    }

    public function test_guest_with_existing_email_is_asked_to_login_instead_of_overwriting_account(): void
    {
        $existing = User::factory()->create([
            'name' => 'Akun Lama',
            'email' => 'existing@example.com',
            'role' => 'seminar_participant',
        ]);

        $response = $this->from('/daftar-event?webinar=ai-engineer')->post('/daftar-event', [
            'event_type' => 'webinar',
            'event_key' => 'ai-engineer',
            'nama' => 'Penyusup',
            'email' => 'existing@example.com',
            'whatsapp' => '081234567890',
            'password' => 'NewPass123!',
            'password_confirmation' => 'NewPass123!',
        ]);

        $response->assertRedirect('/daftar-event?webinar=ai-engineer');
        $response->assertSessionHasErrors('email');
        $this->assertGuest();
        $this->assertSame('Akun Lama', $existing->fresh()->name);
    }

    public function test_paid_webinar_requires_payment_proof_even_if_client_tampers_amount(): void
    {
        $this->get('/daftar-event?webinar=seminar-coding')
            ->assertOk()
            ->assertSee('Rp 49.000')
            ->assertSee('name="payment_proof"', false);

        $response = $this->post('/daftar-event', [
            'event_type' => 'webinar',
            'event_key' => 'seminar-coding',
            'event_name' => 'Seminar Coding: From Zero to Coder',
            'amount' => '0',
            'nama' => 'Budi Bayar',
            'email' => 'budi.bayar@example.com',
            'whatsapp' => '081234567891',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ]);

        $response->assertSessionHasErrors('payment_proof');
        $this->assertDatabaseMissing('users', ['email' => 'budi.bayar@example.com']);
    }

    public function test_paid_webinar_creates_account_and_stores_proof_when_uploaded(): void
    {
        Storage::fake('local');

        $response = $this->post('/daftar-event', [
            'event_type' => 'webinar',
            'event_key' => 'seminar-coding',
            'amount' => '0',
            'nama' => 'Sari Lunas',
            'email' => 'sari.lunas@example.com',
            'whatsapp' => '081234567892',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'payment_proof' => UploadedFile::fake()->create('bukti-transfer.pdf', 120, 'application/pdf'),
        ]);

        $response->assertRedirect(route('seminar.dashboard'));

        $user = User::where('email', 'sari.lunas@example.com')->firstOrFail();
        $this->assertAuthenticatedAs($user);

        $profile = SeminarProfile::where('user_id', $user->id)->firstOrFail();
        $this->assertNotNull($profile->payment_proof_path);
        Storage::disk('local')->assertExists($profile->payment_proof_path);

        $order = EventOrder::where('user_email', 'sari.lunas@example.com')->firstOrFail();
        $this->assertSame(49000.0, (float) $order->amount);
        $this->assertSame('pending', $order->status);
    }

    public function test_paid_workshop_requires_and_accepts_payment_proof(): void
    {
        Storage::fake('local');

        $this->post('/pendaftaran-workshop', [
            'event_type' => 'workshop',
            'event_key' => 'nextjs',
            'nama' => 'Workshop Guest',
            'email' => 'workshop@example.com',
            'whatsapp' => '081234567893',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ])->assertSessionHasErrors('payment_proof');

        $this->post('/pendaftaran-workshop', [
            'event_type' => 'workshop',
            'event_key' => 'nextjs',
            'nama' => 'Workshop Guest',
            'email' => 'workshop@example.com',
            'whatsapp' => '081234567893',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'payment_proof' => UploadedFile::fake()->image('bukti-workshop.png'),
        ])->assertRedirect(route('seminar.dashboard'));

        $this->assertDatabaseHas('event_orders', [
            'user_email' => 'workshop@example.com',
            'amount' => 199000,
            'status' => 'pending',
        ]);
    }

    public function test_paid_bootcamp_requires_and_accepts_payment_proof(): void
    {
        Storage::fake('local');

        $this->post('/pendaftaran-bootcamp', [
            'event_type' => 'bootcamp',
            'event_key' => 'bootcamp-web-dev',
            'nama' => 'Bootcamp Guest',
            'email' => 'bootcamp@example.com',
            'whatsapp' => '081234567894',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ])->assertSessionHasErrors('payment_proof');

        $this->post('/pendaftaran-bootcamp', [
            'event_type' => 'bootcamp',
            'event_key' => 'bootcamp-web-dev',
            'nama' => 'Bootcamp Guest',
            'email' => 'bootcamp@example.com',
            'whatsapp' => '081234567894',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'payment_proof' => UploadedFile::fake()->image('bukti-bootcamp.jpg'),
        ])->assertRedirect(route('seminar.dashboard'));

        $this->assertDatabaseHas('event_orders', [
            'user_email' => 'bootcamp@example.com',
            'amount' => 2500000,
            'status' => 'pending',
        ]);
    }

    public function test_logged_in_non_seminar_user_reuses_account_without_overwriting_role(): void
    {
        $pklUser = User::factory()->create([
            'name' => 'Siswa PKL',
            'email' => 'pkl@example.com',
            'role' => 'pkl_student',
        ]);

        $response = $this->actingAs($pklUser)->post('/daftar-event', [
            'event_type' => 'webinar',
            'event_key' => 'ai-engineer',
            'whatsapp' => '081255556666',
        ]);

        $response->assertRedirect('/daftar-event-berhasil');
        $this->assertSame('pkl_student', $pklUser->fresh()->role);
        $this->assertSame(1, User::where('email', 'pkl@example.com')->count());
        $this->assertDatabaseHas('event_orders', [
            'user_email' => 'pkl@example.com',
            'status' => 'paid',
        ]);
    }

    public function test_login_with_redirect_parameter_returns_user_to_event_registration_page(): void
    {
        $pendingUser = User::factory()->create([
            'email' => 'pending@example.com',
            'role' => 'pending_role',
        ]);

        $this->get('/login?redirect=' . urlencode('/daftar-event?webinar=ai-engineer'))
            ->assertOk();

        $loginResponse = $this->post('/login', [
            'email' => 'pending@example.com',
            'password' => 'password',
        ]);

        $loginResponse->assertLocation('/daftar-event?webinar=ai-engineer');

        $this->post('/logout');

        $category = SeminarCategory::create([
            'name' => 'Seminar Redirect',
            'slug' => 'seminar-redirect',
            'is_active' => true,
        ]);

        $seminarUser = User::factory()->create([
            'email' => 'seminar.user@example.com',
            'role' => 'seminar_participant',
        ]);

        $this->get('/login?redirect=' . urlencode('/register-seminar?seminar_category_id=' . $category->id))
            ->assertOk();

        $this->post('/login', [
            'email' => 'seminar.user@example.com',
            'password' => 'password',
        ])->assertLocation('/register-seminar?seminar_category_id=' . $category->id);
    }
}
