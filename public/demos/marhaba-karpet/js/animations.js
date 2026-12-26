/* ==========================================================================
   Marhaba Karpet Demo — Pure CSS/JS Animations (Zero GSAP Dependency)
   Silk-curtain intro, scroll progress bar, IntersectionObserver reveals,
   scroll-spy navigation, and UI micro-animations.
   ========================================================================== */
(function (root) {
    'use strict';

    var MD = (root.MarhabaDemo = root.MarhabaDemo || {});
    var INTRO_SEEN_KEY = 'mk_demo_intro_seen';

    function prefersReducedMotion() {
        return Boolean(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    function playHeroEntrance() {
        var staggers = document.querySelectorAll('[data-hero-stagger]');
        var cards = document.querySelectorAll('[data-hero-card]');
        staggers.forEach(function (el, idx) {
            el.style.transitionDelay = (idx * 90) + 'ms';
            el.classList.add('mk-hero-in');
        });
        cards.forEach(function (el, idx) {
            el.style.transitionDelay = (220 + idx * 120) + 'ms';
            el.classList.add('mk-hero-in');
            var floatId = el.getAttribute('data-hero-float');
            if (floatId && !prefersReducedMotion()) {
                setTimeout(function () {
                    el.style.transitionDelay = '0ms';
                    el.classList.add('mk-hero-float-' + floatId, 'mk-floating');
                }, 1150 + idx * 120);
            }
        });
    }

    var introTimers = [];
    function clearIntroTimers() {
        introTimers.forEach(clearTimeout);
        introTimers = [];
    }

    function runIntro(forcePlay) {
        var introEl = document.getElementById('mk-intro-curtain');
        if (!introEl || prefersReducedMotion()) {
            if (introEl) introEl.style.display = 'none';
            playHeroEntrance();
            return;
        }

        var urlForce = false;
        try {
            urlForce = new URLSearchParams(root.location.search).get('intro') === '1';
        } catch (e) { /* ignore */ }

        var seen = false;
        try { seen = root.sessionStorage.getItem(INTRO_SEEN_KEY) === '1'; } catch (e) { /* ignore */ }

        if (!forcePlay && seen && !urlForce) {
            introEl.style.display = 'none';
            playHeroEntrance();
            return;
        }

        try { root.sessionStorage.setItem(INTRO_SEEN_KEY, '1'); } catch (e) { /* ignore */ }

        clearIntroTimers();
        introEl.style.display = 'flex';
        introEl.classList.remove('mk-intro-show', 'mk-intro-parting');
        document.body.classList.add('overflow-hidden');

        // Reset hero state
        document.querySelectorAll('[data-hero-stagger], [data-hero-card]').forEach(function (el) {
            el.classList.remove('mk-hero-in', 'mk-floating');
        });

        var finished = false;
        var parting = false;

        function startParting() {
            if (parting || finished) return;
            parting = true;
            introEl.classList.add('mk-intro-parting');
            introTimers.push(setTimeout(playHeroEntrance, 480));
            introTimers.push(setTimeout(function () {
                finished = true;
                introEl.style.display = 'none';
                document.body.classList.remove('overflow-hidden');
            }, 1260));
        }

        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                introEl.classList.add('mk-intro-show');
            });
        });

        introTimers.push(setTimeout(startParting, 1950));

        introEl.onclick = startParting;
        function onEsc(e) {
            if (e.key === 'Escape') {
                startParting();
                root.removeEventListener('keydown', onEsc);
            }
        }
        root.addEventListener('keydown', onEsc);
    }

    MD.replayIntro = function () {
        var introEl = document.getElementById('mk-intro-curtain');
        if (!introEl) {
            root.location.href = MD.pageUrl('index.html?intro=1');
            return;
        }
        root.scrollTo({ top: 0, behavior: 'auto' });
        runIntro(true);
    };

    MD.animatePriceFlip = function (elements) {
        if (prefersReducedMotion() || !elements) return;
        Array.prototype.forEach.call(elements, function (el) {
            el.classList.remove('mk-price-flip');
            void el.offsetWidth;
            el.classList.add('mk-price-flip');
        });
    };

    MD.animateCardsReveal = function (elements) {
        if (prefersReducedMotion() || !elements) return;
        Array.prototype.forEach.call(elements, function (el, idx) {
            el.style.animationDelay = Math.min(idx * 40, 280) + 'ms';
            el.classList.remove('mk-card-in');
            void el.offsetWidth;
            el.classList.add('mk-card-in');
        });
    };

    MD.animateModalOpen = function (modalEl) {
        if (prefersReducedMotion() || !modalEl) return;
        modalEl.classList.remove('mk-modal-open');
        void modalEl.offsetWidth;
        modalEl.classList.add('mk-modal-open');
    };

    MD.animateTotalPulse = function (el) {
        if (prefersReducedMotion() || !el) return;
        el.classList.remove('mk-total-pulse');
        void el.offsetWidth;
        el.classList.add('mk-total-pulse');
    };

    MD.initAnimations = function () {
        // 1. Scroll progress bar
        var progressEl = document.getElementById('scroll-progress-bar');
        if (progressEl) {
            var ticking = false;
            var updateProgress = function () {
                var doc = document.documentElement;
                var scrollable = Math.max(1, doc.scrollHeight - root.innerHeight);
                var ratio = Math.min(1, Math.max(0, (root.scrollY || doc.scrollTop || 0) / scrollable));
                progressEl.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
                ticking = false;
            };
            root.addEventListener('scroll', function () {
                if (!ticking) {
                    ticking = true;
                    requestAnimationFrame(updateProgress);
                }
            }, { passive: true });
            updateProgress();
        }

        // 2. Intro curtain / hero entrance
        runIntro(false);

        // 3. Reveal on scroll
        var revealNodes = document.querySelectorAll('[data-reveal], [data-reveal-item]');
        if (prefersReducedMotion() || !('IntersectionObserver' in root)) {
            revealNodes.forEach(function (el) { el.classList.add('mk-revealed'); });
        } else {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    var el = entry.target;
                    if (el.hasAttribute('data-reveal-item')) {
                        var parent = el.closest('[data-reveal-group]');
                        if (parent) {
                            var siblings = Array.prototype.slice.call(parent.querySelectorAll('[data-reveal-item]'));
                            var i = siblings.indexOf(el);
                            el.style.transitionDelay = Math.min(Math.max(0, i) * 65, 360) + 'ms';
                        }
                    }
                    el.classList.add('mk-revealed');
                    io.unobserve(el);
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

            revealNodes.forEach(function (el) { io.observe(el); });
        }

        // 4. Scroll-spy nav highlighting
        var sectionIds = ['top', 'katalog', 'reseller', 'bantu-pilih', 'galeri-ig', 'showroom'];
        var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
        if (sections.length && 'IntersectionObserver' in root) {
            var spy = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    var id = entry.target.id;
                    document.querySelectorAll('[data-nav-target]').forEach(function (link) {
                        link.classList.toggle('mk-active-nav', link.getAttribute('data-nav-target') === id);
                    });
                });
            }, { rootMargin: '-40% 0px -45% 0px', threshold: 0 });
            sections.forEach(function (sec) { spy.observe(sec); });
        }
    };
})(window);
