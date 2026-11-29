<x-layout>
    <x-slot name="title">Katalog Produk SaaS & Aplikasi Industri — Elcoding</x-slot>

    @push('preload')
    <link rel="preload" as="image" href="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80">
    @endpush

    @push('styles')
    <link rel='stylesheet' id='elementor-post-11887-css' href='{{ asset("css/post-11887.css?v=3") }}' media='all' />
    <style>
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        /* SaaS Section */
        .saas-content-section {
            background-color: #F8FAFC;
            padding: 60px 0 100px;
            min-height: 70vh;
        }

        .saas-intro {
            text-align: center;
            max-width: 780px;
            margin: 0 auto 50px;
        }

        .saas-intro-tag {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: #EEF2FF;
            color: #4B6BF5;
            padding: 6px 16px;
            border-radius: 30px;
            font-size: 12px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            margin-bottom: 16px;
            border: 1px solid #E0E7FF;
        }

        .saas-intro h2 {
            font-size: 32px;
            font-weight: 800;
            color: #0F172A;
            line-height: 1.3;
            margin: 0 0 14px;
        }

        .saas-intro h2 span {
            color: #4B6BF5;
        }

        .saas-intro p {
            font-size: 15px;
            color: #64748B;
            line-height: 1.6;
            margin: 0;
        }

        /* Grid */
        .saas-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 28px;
        }

        /* Card */
        .saas-card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 16px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
            transition: all 0.3s ease;
            text-decoration: none !important;
            color: inherit;
            position: relative;
        }

        .saas-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 16px 36px rgba(75, 107, 245, 0.12);
            border-color: #4B6BF5;
        }

        /* Card Header / Thumbnail */
        .saas-card-header {
            position: relative;
            height: 190px;
            background-size: cover;
            background-position: center;
            background-color: #1E293B;
            overflow: hidden;
            border-bottom: 1px solid #E2E8F0;
        }

        .saas-card-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(15, 23, 42, 0.2) 0%, rgba(15, 23, 42, 0.75) 100%);
            transition: background 0.3s ease;
        }

        .saas-card:hover .saas-card-overlay {
            background: linear-gradient(180deg, rgba(75, 107, 245, 0.2) 0%, rgba(15, 23, 42, 0.85) 100%);
        }

        .saas-badge-category {
            position: absolute;
            top: 14px;
            left: 14px;
            background: rgba(255, 255, 255, 0.95);
            color: #0F172A;
            font-size: 11px;
            font-weight: 700;
            padding: 5px 12px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
            z-index: 2;
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .saas-badge-live {
            position: absolute;
            top: 14px;
            right: 14px;
            background: rgba(16, 185, 129, 0.9);
            color: #FFFFFF;
            font-size: 11px;
            font-weight: 800;
            padding: 4px 10px;
            border-radius: 20px;
            z-index: 2;
            display: flex;
            align-items: center;
            gap: 6px;
            letter-spacing: 0.5px;
            text-transform: uppercase;
        }

        .saas-live-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #FFFFFF;
            display: inline-block;
            animation: saasPulse 1.5s infinite;
        }

        @keyframes saasPulse {
            0% { transform: scale(0.9); opacity: 0.8; }
            50% { transform: scale(1.3); opacity: 1; }
            100% { transform: scale(0.9); opacity: 0.8; }
        }

        .saas-header-icon {
            position: absolute;
            bottom: 16px;
            left: 16px;
            z-index: 2;
            width: 44px;
            height: 44px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.95);
            color: #4B6BF5;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            transition: transform 0.3s ease;
        }

        .saas-card:hover .saas-header-icon {
            transform: scale(1.1);
            background: #4B6BF5;
            color: #FFFFFF;
        }

        /* Card Body */
        .saas-card-body {
            padding: 22px 22px 16px;
            flex-grow: 1;
        }

        .saas-title {
            font-size: 18px !important;
            font-weight: 800 !important;
            color: #0F172A !important;
            margin: 0 0 6px 0 !important;
            line-height: 1.35 !important;
            transition: color 0.25s ease;
        }

        .saas-card:hover .saas-title {
            color: #4B6BF5 !important;
        }

        .saas-tagline {
            font-size: 12.5px;
            font-weight: 700;
            color: #4B6BF5;
            margin: 0 0 10px 0;
            display: block;
            line-height: 1.4;
        }

        .saas-desc {
            font-size: 13.5px;
            color: #64748B;
            line-height: 1.6;
            margin: 0;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        /* Card Footer */
        .saas-card-footer {
            padding: 16px 22px;
            background: #FAFCFF;
            border-top: 1px solid #E2E8F0;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .saas-instant-badge {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 11.5px;
            font-weight: 700;
            color: #475569;
        }

        .saas-instant-badge i {
            color: #F59E0B;
        }

        .saas-open-btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 18px;
            border-radius: 20px;
            background: #4B6BF5;
            color: #FFFFFF !important;
            font-size: 12.5px;
            font-weight: 700;
            transition: all 0.25s ease;
            box-shadow: 0 2px 8px rgba(75, 107, 245, 0.25);
        }

        .saas-card:hover .saas-open-btn {
            background: #3855d8;
            transform: translateX(3px);
            box-shadow: 0 4px 14px rgba(75, 107, 245, 0.4);
        }

        /* Bottom CTA Box */
        .saas-cta-box {
            margin-top: 60px;
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 20px;
            padding: 35px 40px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 25px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
        }

        .saas-cta-left {
            display: flex;
            align-items: center;
            gap: 20px;
        }

        .saas-cta-icon {
            width: 56px;
            height: 56px;
            border-radius: 16px;
            background: #EEF2FF;
            color: #4B6BF5;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            flex-shrink: 0;
        }

        .saas-cta-text h3 {
            font-size: 18px;
            font-weight: 800;
            color: #0F172A;
            margin: 0 0 5px 0;
        }

        .saas-cta-text p {
            font-size: 13.5px;
            color: #64748B;
            margin: 0;
            line-height: 1.5;
        }

        .saas-cta-btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 13px 28px;
            background: #4B6BF5;
            color: #FFFFFF !important;
            font-weight: 700;
            font-size: 14px;
            border-radius: 30px;
            text-decoration: none !important;
            white-space: nowrap;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(75, 107, 245, 0.3);
            flex-shrink: 0;
        }

        .saas-cta-btn:hover {
            background: #3855d8;
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(75, 107, 245, 0.4);
        }

        /* Responsive Breakpoints */
        @media (max-width: 991px) {
            .saas-grid {
                grid-template-columns: repeat(2, 1fr) !important;
                gap: 22px;
            }

            .saas-cta-box {
                flex-direction: column;
                text-align: center;
                padding: 30px 25px;
            }

            .saas-cta-left {
                flex-direction: column;
                text-align: center;
            }
        }

        @media (max-width: 640px) {
            .saas-grid {
                grid-template-columns: 1fr !important;
                gap: 20px;
            }

            .saas-intro h2 {
                font-size: 24px;
            }

            .saas-content-section {
                padding: 40px 0 70px;
            }

            .saas-card-header {
                height: 170px;
            }
        }
    </style>
    @endpush

    <!-- Hero Section -->
    <section class="ve-page-hero" style="background-image:url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80');">
        <div class="ve-page-hero-overlay"></div>
        <div class="container ve-page-hero-content">
            <span class="ve-section-tag">Elcoding Enterprise</span>
            <h1>Katalog <span>Produk SaaS</span></h1>
            <nav aria-label="breadcrumb">
                <ol class="ve-breadcrumb">
                    <li><a href="{{ url('/') }}">Home</a></li>
                    <li class="active">Produk SaaS</li>
                </ol>
            </nav>
        </div>
    </section>

    <!-- Main SaaS Content Section -->
    <section class="saas-content-section">
        <div class="container">
            
            <!-- Section Title & Subtitle -->
            <div class="saas-intro">
                <div class="saas-intro-tag">
                    <i class="fa-solid fa-cubes"></i> Ekosistem Solusi Industri
                </div>
                <h2>Aplikasi Bisnis & <span>SaaS Siap Pakai</span></h2>
                <p>Jelajahi platform SaaS siap pakai untuk berbagai sektor industri. Langsung buka dan evaluasi dashboard operasional demo tanpa hambatan login.</p>
            </div>

            <!-- SaaS Grid -->
            <div class="saas-grid">
                @php
                    $productIcons = [
                        'clean' => 'fa-solid fa-shirt',
                        'bengkel' => 'fa-solid fa-wrench',
                        'barbershop' => 'fa-solid fa-scissors',
                        'resto' => 'fa-solid fa-utensils',
                        'bimbel' => 'fa-solid fa-graduation-cap',
                        'prosal' => 'fa-solid fa-building',
                        'travel' => 'fa-solid fa-plane-departure',
                        'techfix' => 'fa-solid fa-screwdriver-wrench',
                        'klinik' => 'fa-solid fa-hospital',
                        'crm' => 'fa-solid fa-users-gear',
                    ];

                    $productImages = [
                        'clean' => 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=800&q=80',
                        'bengkel' => 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80',
                        'barbershop' => 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
                        'resto' => 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
                        'bimbel' => 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
                        'prosal' => 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
                        'travel' => 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
                        'techfix' => 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
                        'klinik' => 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80',
                        'crm' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
                    ];
                @endphp

                @forelse($products as $product)
                    @php
                        $slug = $product->slug ?? 'default';
                        $iconClass = $productIcons[$slug] ?? 'fa-solid fa-laptop-code';
                        $bgImage = $productImages[$slug] ?? 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80';
                        if (!empty($product->thumbnail) && file_exists(public_path($product->thumbnail))) {
                            $bgImage = asset($product->thumbnail);
                        }
                    @endphp

                    <a href="{{ url($product->target_url) }}" class="saas-card" title="Buka Demo {{ $product->name }}">
                        <div>
                            <!-- Header / Thumbnail -->
                            <div class="saas-card-header" style="background-image: url('{{ $bgImage }}');">
                                <div class="saas-card-overlay"></div>
                                
                                <!-- Category Badge -->
                                <div class="saas-badge-category">
                                    <i class="fa-solid fa-tag" style="color: #4B6BF5;"></i>
                                    <span>{{ $product->category ?? 'SaaS App' }}</span>
                                </div>

                                <!-- Live Badge -->
                                <div class="saas-badge-live">
                                    <span class="saas-live-dot"></span>
                                    <span>Live</span>
                                </div>

                                <!-- Floating Icon -->
                                <div class="saas-header-icon">
                                    <i class="{{ $iconClass }}"></i>
                                </div>
                            </div>

                            <!-- Body -->
                            <div class="saas-card-body">
                                <h3 class="saas-title">{{ $product->name }}</h3>
                                @if(!empty($product->tagline))
                                    <span class="saas-tagline">{{ $product->tagline }}</span>
                                @endif
                                <p class="saas-desc">{{ $product->description }}</p>
                            </div>
                        </div>

                        <!-- Footer -->
                        <div class="saas-card-footer">
                            <div class="saas-instant-badge">
                                <i class="fa-solid fa-bolt"></i>
                                <span>Akses Instan Tanpa Login</span>
                            </div>
                            <span class="saas-open-btn">
                                Buka Demo <i class="fa-solid fa-arrow-right"></i>
                            </span>
                        </div>
                    </a>
                @empty
                    <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: #fff; border-radius: 16px; border: 1px solid #E2E8F0;">
                        <i class="fa-solid fa-box-open" style="font-size: 40px; color: #94A3B8; margin-bottom: 12px; display: block;"></i>
                        <h4 style="font-size: 18px; font-weight: 700; color: #0F172A;">Belum Ada Produk SaaS yang Aktif</h4>
                        <p style="font-size: 14px; color: #64748B;">Katalog sedang dalam pembaruan.</p>
                    </div>
                @endforelse
            </div>

            <!-- Bottom CTA -->
            <div class="saas-cta-box">
                <div class="saas-cta-left">
                    <div class="saas-cta-icon">
                        <i class="fa-solid fa-headset"></i>
                    </div>
                    <div class="saas-cta-text">
                        <h3>Butuh Solusi Custom Sesuai Alur Bisnis Anda?</h3>
                        <p>Software House Elcoding siap membangun aplikasi industri dari nol sesuai kebutuhan spesifik perusahaan Anda.</p>
                    </div>
                </div>
                <a href="{{ url('/kontak') }}" class="saas-cta-btn">
                    Konsultasi Gratis <i class="fa-solid fa-arrow-right"></i>
                </a>
            </div>

        </div>
    </section>
</x-layout>
