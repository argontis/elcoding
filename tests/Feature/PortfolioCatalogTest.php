<?php

namespace Tests\Feature;

use App\Models\Portofolio;
use Database\Seeders\AdminSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PortfolioCatalogTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_displays_updated_portfolios_and_hides_removed_ones(): void
    {
        $this->seed(AdminSeeder::class);

        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('1Langkah');
        $response->assertSee('Pesantrends');
        $response->assertSee('Elrhea Clinic');
        $response->assertDontSee('Film Islami Kemenag');
        $response->assertDontSee('TOSTEM Prima Cipta');
        $response->assertDontSee('Tutur Bangsa');
    }

    public function test_portfolio_index_and_detail_pages_render_readme_details_and_urls(): void
    {
        $this->seed(AdminSeeder::class);

        $index = $this->get('/portofolio');
        $index->assertStatus(200);
        $index->assertSee('1Langkah');
        $index->assertSee('Pesantrends');
        $index->assertSee('Elrhea Clinic');
        $index->assertSee('https://www.1langkah.com');
        $index->assertSee('https://pesantrends.com/');
        $index->assertDontSee('Film Islami Kemenag');

        $satuLangkah = Portofolio::where('title', '1Langkah')->firstOrFail();
        $this->get('/portofolio/' . $satuLangkah->id)
            ->assertStatus(200)
            ->assertSee('Laravel 12')
            ->assertSee('https://www.1langkah.com');

        $pesantrends = Portofolio::where('title', 'Pesantrends')->firstOrFail();
        $this->get('/portofolio/' . $pesantrends->id)
            ->assertStatus(200)
            ->assertSee('Filament 5')
            ->assertSee('https://pesantrends.com/');

        $elrhea = Portofolio::where('title', 'Elrhea Clinic')->firstOrFail();
        $this->get('/portofolio/' . $elrhea->id)
            ->assertStatus(200)
            ->assertSee('SIMKlinik')
            ->assertSee('ICD-10');
    }
}
