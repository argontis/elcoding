<?php

namespace Tests\Feature;

use App\Models\Event;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminEventTypeTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_edit_and_filter_events_with_unrestricted_custom_types(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin)->get('/admin/event/create')
            ->assertOk()
            ->assertSee('list="eventTypeSuggestions"', false);

        // Create event with arbitrary custom type
        $this->actingAs($admin)->post('/admin/event', [
            'type' => 'Hackathon Nasional',
            'title' => 'Elcoding Hackathon 2026',
            'duration_or_date' => '15 Des 2026',
            'price' => 'Gratis / Free',
        ])->assertRedirect('/admin/event');

        $event = Event::where('title', 'Elcoding Hackathon 2026')->firstOrFail();
        $this->assertSame('Hackathon Nasional', $event->type);

        // Create a second event with another custom type
        Event::create([
            'type' => 'Company Visit',
            'title' => 'Visit Tech Startup',
            'slug' => 'visit-tech-startup',
            'price' => 'Rp 50.000',
        ]);

        // Index shows both custom types in filter and filters case-insensitively
        $this->actingAs($admin)->get('/admin/event?type=hackathon%20nasional')
            ->assertOk()
            ->assertSee('Elcoding Hackathon 2026')
            ->assertSee('Hackathon Nasional')
            ->assertDontSee('Visit Tech Startup');

        // Edit event to another custom type
        $this->actingAs($admin)->put('/admin/event/' . $event->id, [
            'type' => 'Tech Talk & Networking',
            'title' => 'Elcoding Hackathon 2026',
            'duration_or_date' => '15 Des 2026',
            'price' => 'Gratis / Free',
        ])->assertRedirect('/admin/event');

        $this->assertSame('Tech Talk & Networking', $event->fresh()->type);
    }
}
