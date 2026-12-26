/* Pesantrends Demo — Homepage (Hero Carousel, Campaign Filter Grid, Cara Berdonasi) */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    PD.pages = PD.pages || {};

    PD.renderCampaignCard = function (campaign) {
        var school = PD.store.getSchoolById(campaign.school_id);
        var group = PD.getCategoryGroup(campaign.category);
        var groupLabel = PD.CATEGORY_GROUPS[group] ? PD.CATEGORY_GROUPS[group].label : 'Fasilitas';
        var pct = campaign.target_amount > 0 ? Math.min(100, Math.round((campaign.current_amount / campaign.target_amount) * 1000) / 10) : 0;

        return '' +
            '<article data-campaign-card data-group="' + PD.escapeHtml(group) + '" class="group relative flex flex-col overflow-hidden rounded-2xl border border-[#e2e7e3] bg-white transition hover:border-forest-200 hover:shadow-md">' +
            '  <div class="relative aspect-[1.88] overflow-hidden bg-forest-50">' +
            '    <img src="' + PD.escapeHtml(campaign.image) + '" alt="' + PD.escapeHtml(campaign.title) + '" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy">' +
            '    <span class="absolute left-4 top-4 rounded-md bg-white/95 px-2.5 py-1.5 text-xs font-bold text-forest-900">' + PD.escapeHtml(groupLabel) + '</span>' +
            '  </div>' +
            '  <div class="flex flex-1 flex-col p-5">' +
            '    <p class="text-[13px] font-medium text-ink-soft">' + PD.escapeHtml(school ? school.name : 'Pesantrends') + '</p>' +
            '    <h3 class="mt-2 text-lg font-bold leading-snug tracking-tight text-ink lg:text-xl">' + PD.escapeHtml(campaign.title) + '</h3>' +
            '    <div class="mt-auto pt-5">' +
            '      <div class="flex items-baseline justify-between gap-2 text-xs text-ink-soft">' +
            '        <span><strong class="text-base font-bold text-forest-900">' + PD.formatRupiah(campaign.current_amount) + '</strong> terkumpul</span>' +
            '        <span>' + pct.toFixed(1).replace('.', ',') + '%</span>' +
            '      </div>' +
            '      <div class="my-2 h-1.5 w-full overflow-hidden rounded-full bg-forest-100">' +
            '        <div class="h-full rounded-full bg-forest-600 transition-all" style="width:' + pct + '%"></div>' +
            '      </div>' +
            '      <p class="text-[13px] text-ink-soft">Target ' + PD.formatRupiah(campaign.target_amount) + '</p>' +
            '    </div>' +
            '    <a href="#/bantu-pesantren/' + PD.escapeHtml(campaign.slug) + '" class="mt-5 flex min-h-11 items-center justify-between border-t border-forest-100 pt-4 text-sm font-bold text-forest-900 after:absolute after:inset-0">' +
            '      <span>Donasi Sekarang</span>' +
            '      ' + PD.icon('arrow-right', 'h-5 w-5 transition-transform group-hover:translate-x-1') +
            '    </a>' +
            '  </div>' +
            '</article>';
    };

    PD.pages.home = function () {
        var state = PD.store.get();
        var slides = state.heroSlides || [];
        var campaigns = state.campaigns.slice().sort(function (a, b) {
            return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
        });

        var slidesHtml = slides.map(function (slide, idx) {
            var headingTag = idx === 0 ? 'h1' : 'h2';
            return '' +
                '<article data-carousel-slide class="relative isolate w-full shrink-0 snap-center snap-always overflow-hidden bg-[#082e21]">' +
                '  <div class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[58%] overflow-hidden md:inset-y-0 md:left-auto md:right-0 md:h-full md:w-[58%] lg:w-[56%]" aria-hidden="true">' +
                '    <img src="' + PD.escapeHtml(slide.image) + '" alt="" class="h-full w-full object-cover object-top md:object-center">' +
                '    <div class="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#082e21] via-[#082e21]/80 to-transparent md:hidden"></div>' +
                '    <div class="absolute inset-y-0 left-0 hidden w-44 bg-linear-to-r from-[#082e21] via-[#082e21]/80 to-transparent md:block lg:w-56"></div>' +
                '  </div>' +
                '  <div class="container-wide flex min-h-[470px] flex-col justify-end pb-16 pt-44 md:min-h-[410px] md:pb-20 md:pt-12 lg:min-h-[clamp(420px,32vw,510px)]">' +
                '    <div class="md:my-auto">' +
                '      <p class="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.19em] text-[#f6d894] sm:text-xs">' +
                '        <span class="h-px w-9 bg-current" aria-hidden="true"></span>' +
                '        <span>' + PD.escapeHtml(slide.eyebrow) + '</span>' +
                '      </p>' +
                '      <' + headingTag + ' class="mt-4 max-w-[14ch] text-[clamp(1.7rem,9vw,3.2rem)] font-bold leading-[1.13] tracking-[-0.05em] text-white md:max-w-xl md:text-[clamp(2.5rem,4.65vw,4.3rem)]">' +
                '        ' + PD.escapeHtml(slide.title_line_1) +
                (slide.title_line_2 ? '<br><em class="font-serif text-[1.07em] font-normal italic tracking-[-0.035em] text-[#ffdc93]">' + PD.escapeHtml(slide.title_line_2) + '</em>' : '') +
                '      </' + headingTag + '>' +
                '      <p class="mt-4 max-w-[29rem] text-sm leading-relaxed text-white/90 sm:text-base md:w-[48%] lg:text-[17px]">' + PD.escapeHtml(slide.subtitle) + '</p>' +
                (slide.cta_label ? '<div class="mt-6"><a href="' + slide.cta_url + '" class="btn-gold"><span>' + PD.escapeHtml(slide.cta_label) + '</span>' + PD.icon('arrow-right', 'h-4 w-4') + '</a></div>' : '') +
                '    </div>' +
                '  </div>' +
                '</article>';
        }).join('');

        var dotsHtml = slides.map(function (slide, idx) {
            return '<button type="button" data-carousel-dot aria-label="Slide ' + (idx + 1) + '" aria-current="' + (idx === 0 ? 'true' : 'false') + '" class="flex h-11 items-center rounded-md">' +
                '<span data-carousel-bar class="block h-1 rounded-full transition-all duration-300 ' + (idx === 0 ? 'w-10 bg-[#ffdc93]' : 'w-5 bg-white/45 hover:bg-white') + '"></span>' +
                '</button>';
        }).join('');

        var groupButtons = Object.keys(PD.CATEGORY_GROUPS).map(function (key) {
            var g = PD.CATEGORY_GROUPS[key];
            return '<button type="button" data-filter-group="' + key + '" aria-pressed="false" class="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[#dbe2dd] bg-white px-4 text-sm font-semibold text-ink-soft transition hover:bg-forest-50 sm:px-5">' +
                PD.icon(g.icon, 'h-4 w-4') + '<span>' + g.label + '</span></button>';
        }).join('');

        var steps = [
            { num: '01', title: 'Pilih penggalangan dana', desc: 'Tentukan pesantren atau kebutuhan santri yang ingin Anda bantu.' },
            { num: '02', title: 'Tentukan nominal', desc: 'Buka detail kampanye dan pilih nominal infak atau sedekah.' },
            { num: '03', title: 'Selesaikan pembayaran', desc: 'Ikuti petunjuk pembayaran aman dan transparan di Pesantrends.' }
        ];

        var html = '' +
            '<section class="relative bg-[#082e21] text-white" data-hero-carousel aria-roledescription="carousel" aria-label="Banner utama">' +
            '  <div data-carousel-track class="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth cursor-grab" tabindex="0">' + slidesHtml + '</div>' +
            '  <div class="pointer-events-none absolute inset-x-0 bottom-3 z-10 md:bottom-6">' +
            '    <div class="container-wide flex items-center justify-between">' +
            '      <div class="pointer-events-auto flex items-center gap-2" role="tablist">' + dotsHtml + '</div>' +
            '      <div class="pointer-events-auto flex items-center gap-2.5">' +
            '        <button type="button" data-carousel-prev aria-label="Slide sebelumnya" class="flex size-11 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white backdrop-blur-sm transition hover:bg-white hover:text-forest-950">' + PD.icon('chevron-left', 'h-5 w-5') + '</button>' +
            '        <button type="button" data-carousel-next aria-label="Slide berikutnya" class="flex size-11 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white backdrop-blur-sm transition hover:bg-white hover:text-forest-950">' + PD.icon('chevron-right', 'h-5 w-5') + '</button>' +
            '      </div>' +
            '    </div>' +
            '  </div>' +
            '</section>' +
            '<section id="kampanye" class="bg-white py-8 sm:py-12">' +
            '  <div class="container-wide">' +
            '    <div class="flex items-center justify-between gap-3">' +
            '      <h2 class="text-[clamp(1.3rem,4.8vw,2rem)] font-bold leading-tight tracking-[-0.04em] text-ink">Penggalangan Dana</h2>' +
            '      <a href="#/bantu-pesantren" class="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest-900 transition hover:text-forest-700 sm:text-sm"><span>Lihat semua</span>' + PD.icon('arrow-right', 'h-4 w-4') + '</a>' +
            '    </div>' +
            '    <div data-campaign-filter-bar class="no-scrollbar mt-3 flex gap-2 overflow-x-auto py-1 sm:mt-4 sm:gap-3">' +
            '      <button type="button" data-filter-group="semua" aria-pressed="true" class="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-forest-900 bg-forest-900 px-4 text-sm font-semibold text-white transition sm:px-5">' + PD.icon('layout-grid', 'h-4 w-4') + '<span>Semua</span></button>' +
            groupButtons +
            '    </div>' +
            '    <div class="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">' + campaigns.map(PD.renderCampaignCard).join('') + '</div>' +
            '    <div data-campaign-empty class="mt-6 hidden rounded-2xl border border-dashed border-forest-200 bg-cream-50 p-10 text-center">' +
            '      ' + PD.icon('heart', 'mx-auto h-8 w-8 text-forest-600') +
            '      <p class="mt-3 text-sm font-bold text-ink">Belum ada penggalangan dana pada kategori ini.</p>' +
            '    </div>' +
            '    <p class="mt-5 flex items-start gap-2 text-[13px] text-ink-soft">' + PD.icon('info', 'mt-0.5 h-4 w-4 shrink-0 text-forest-600') + '<span>Setiap donasi diverifikasi dan disalurkan secara transparan kepada pesantren penerima.</span></p>' +
            '  </div>' +
            '</section>' +
            '<section class="bg-forest-50 py-12 sm:py-16">' +
            '  <div class="container-wide">' +
            '    <h2 class="text-3xl font-bold tracking-tight text-forest-950">Cara berdonasi</h2>' +
            '    <ol class="mt-7 grid gap-6 sm:grid-cols-3">' +
            steps.map(function (st) {
                return '<li class="flex items-start gap-4 border-t border-forest-200 pt-5">' +
                    '<span class="font-serif text-3xl italic text-forest-600">' + st.num + '</span>' +
                    '<div><h3 class="text-base font-bold text-ink">' + st.title + '</h3><p class="mt-1 text-sm leading-relaxed text-ink-soft">' + st.desc + '</p></div>' +
                    '</li>';
            }).join('') +
            '    </ol>' +
            '    <div class="mt-8 flex flex-wrap gap-3">' +
            '      <a href="#/bantu-pesantren" class="btn-primary"><span>Pilih Penggalangan Dana</span>' + PD.icon('arrow-right', 'h-4 w-4') + '</a>' +
            '      <a href="#/sekolah" class="btn-outline !bg-white"><span>Jelajahi Direktori Pesantren</span>' + PD.icon('search', 'h-4 w-4') + '</a>' +
            '    </div>' +
            '  </div>' +
            '</section>';

        return {
            title: 'Pesantrends — Bantu Pesantren, Dukung Para Santri',
            html: html,
            bind: function () {
                // Hero Carousel
                var carousel = document.querySelector('[data-hero-carousel]');
                if (carousel) {
                    var track = carousel.querySelector('[data-carousel-track]');
                    var slideEls = Array.from(carousel.querySelectorAll('[data-carousel-slide]'));
                    var dots = Array.from(carousel.querySelectorAll('[data-carousel-dot]'));
                    var currentIndex = 0;

                    var updateDots = function (idx) {
                        currentIndex = idx;
                        dots.forEach(function (dot, i) {
                            var active = i === idx;
                            var bar = dot.querySelector('[data-carousel-bar]');
                            dot.setAttribute('aria-current', active ? 'true' : 'false');
                            if (bar) {
                                bar.classList.toggle('w-10', active);
                                bar.classList.toggle('bg-[#ffdc93]', active);
                                bar.classList.toggle('w-5', !active);
                                bar.classList.toggle('bg-white/45', !active);
                            }
                        });
                    };

                    var goTo = function (idx) {
                        var total = slideEls.length;
                        var next = ((idx % total) + total) % total;
                        track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' });
                        updateDots(next);
                    };

                    carousel.querySelector('[data-carousel-prev]').addEventListener('click', function () { goTo(currentIndex - 1); });
                    carousel.querySelector('[data-carousel-next]').addEventListener('click', function () { goTo(currentIndex + 1); });
                    dots.forEach(function (d, i) { d.addEventListener('click', function () { goTo(i); }); });

                    var scrollTimer = null;
                    track.addEventListener('scroll', function () {
                        if (scrollTimer) return;
                        scrollTimer = requestAnimationFrame(function () {
                            var w = track.clientWidth || 1;
                            var i = Math.max(0, Math.min(slideEls.length - 1, Math.round(track.scrollLeft / w)));
                            if (i !== currentIndex) updateDots(i);
                            scrollTimer = null;
                        });
                    }, { passive: true });
                }

                // Category Filter Pills
                var bar = document.querySelector('[data-campaign-filter-bar]');
                if (bar) {
                    var btns = Array.from(bar.querySelectorAll('[data-filter-group]'));
                    var cards = Array.from(document.querySelectorAll('[data-campaign-card]'));
                    var empty = document.querySelector('[data-campaign-empty]');
                    var activeCls = ['border-forest-900', 'bg-forest-900', 'text-white'];
                    var inactiveCls = ['border-[#dbe2dd]', 'bg-white', 'text-ink-soft', 'hover:bg-forest-50'];

                    btns.forEach(function (btn) {
                        btn.addEventListener('click', function () {
                            var sel = btn.dataset.filterGroup;
                            btns.forEach(function (b) {
                                var active = b === btn;
                                b.setAttribute('aria-pressed', active ? 'true' : 'false');
                                activeCls.forEach(function (c) { b.classList.toggle(c, active); });
                                inactiveCls.forEach(function (c) { b.classList.toggle(c, !active); });
                            });
                            var count = 0;
                            cards.forEach(function (card) {
                                var show = sel === 'semua' || card.dataset.group === sel;
                                card.classList.toggle('hidden', !show);
                                if (show) count++;
                            });
                            if (empty) empty.classList.toggle('hidden', count > 0);
                        });
                    });
                }
            }
        };
    };
})();
