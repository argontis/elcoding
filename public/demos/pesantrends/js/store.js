/* Pesantrends Demo — State Store (localStorage + in-memory fallback) & Toast Notifications */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;

    var STORAGE_KEY = 'pesantrends_demo_v1';
    var state = null;
    var listeners = [];

    function loadState() {
        try {
            var raw = window.localStorage.getItem(STORAGE_KEY);
            if (raw) {
                var parsed = JSON.parse(raw);
                if (parsed && parsed.version === 1 && Array.isArray(parsed.schools)) {
                    return parsed;
                }
            }
        } catch (e) {
            // localStorage unavailable (e.g. strict privacy/file://)
        }
        return PD.createInitialState();
    }

    function saveState() {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
            // Ignore quota/security errors
        }
        listeners.forEach(function (fn) {
            try { fn(state); } catch (err) { /* ignore listener errors */ }
        });
    }

    state = loadState();

    PD.store = {
        get: function () { return state; },
        subscribe: function (fn) { listeners.push(fn); },
        save: saveState,

        resetDemo: function () {
            state = PD.createInitialState();
            try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
            saveState();
            PD.notify('Data demo berhasil direset ke kondisi awal.', 'success');
        },

        setPersona: function (role) {
            if (role === 'guest') {
                state.currentUser = null;
                PD.notify('Beralih ke mode Pengunjung (Guest).', 'info');
            } else if (role === 'admin') {
                state.currentUser = Object.assign({}, PD.PERSONAS.admin);
                PD.notify('Beralih ke mode Administrator.', 'success');
            } else {
                state.currentUser = Object.assign({}, PD.PERSONAS.parent);
                PD.notify('Beralih ke mode Orang Tua (Bambang Sudirman).', 'success');
            }
            saveState();
        },

        login: function (email, password) {
            var cleanEmail = String(email || '').trim().toLowerCase();
            if (cleanEmail.indexOf('admin') !== -1) {
                state.currentUser = Object.assign({}, PD.PERSONAS.admin, { email: cleanEmail || PD.PERSONAS.admin.email });
            } else {
                state.currentUser = Object.assign({}, PD.PERSONAS.parent, {
                    email: cleanEmail || PD.PERSONAS.parent.email,
                    name: cleanEmail === PD.PERSONAS.parent.email ? PD.PERSONAS.parent.name : (cleanEmail.split('@')[0] || 'Pengguna Demo').replace(/[._]/g, ' ')
                });
            }
            saveState();
            PD.notify('Berhasil masuk sebagai ' + state.currentUser.name + ' (mode demo).', 'success');
            return state.currentUser;
        },

        register: function (data) {
            state.currentUser = {
                id: Date.now(),
                role: 'parent',
                name: String(data.name || 'Wali Santri').trim(),
                email: String(data.email || '').trim(),
                phone: String(data.phone || '').trim(),
                whatsapp: String(data.phone || '').trim()
            };
            saveState();
            PD.notify('Akun demo berhasil dibuat. Selamat datang, ' + state.currentUser.name + '!', 'success');
            return state.currentUser;
        },

        logout: function () {
            state.currentUser = null;
            saveState();
            PD.notify('Anda telah keluar dari sesi demo.', 'info');
        },

        updateProfile: function (data) {
            if (!state.currentUser) return;
            state.currentUser.name = data.name || state.currentUser.name;
            state.currentUser.email = data.email || state.currentUser.email;
            state.currentUser.phone = data.phone || '';
            state.currentUser.whatsapp = data.whatsapp || data.phone || '';
            saveState();
            PD.notify('Profil berhasil diperbarui (tersimpan di browser).', 'success');
        },

        getSchoolById: function (id) {
            var num = Number(id);
            return state.schools.find(function (s) { return Number(s.id) === num; }) || null;
        },
        getSchoolBySlug: function (slug) {
            return state.schools.find(function (s) { return s.slug === slug; }) || null;
        },
        getCampaignBySlug: function (slug) {
            return state.campaigns.find(function (c) { return c.slug === slug; }) || null;
        },
        getCampaignById: function (id) {
            return state.campaigns.find(function (c) { return Number(c.id) === Number(id); }) || null;
        },
        getDonationById: function (id) {
            return state.donations.find(function (d) { return d.id === id; }) || null;
        },
        getMentorBySlug: function (slug) {
            return state.mentors.find(function (m) { return m.slug === slug; }) || null;
        },
        getMentorById: function (id) {
            return state.mentors.find(function (m) { return Number(m.id) === Number(id); }) || null;
        },
        getBookingById: function (id) {
            return state.mentorBookings.find(function (b) { return b.id === id; }) || null;
        },
        getArticleBySlug: function (slug) {
            return state.articles.find(function (a) { return a.slug === slug; }) || null;
        },
        getApplicationById: function (id) {
            return state.applications.find(function (a) { return a.id === id; }) || null;
        },

        toggleSavedSchool: function (schoolId) {
            var id = Number(schoolId);
            if (!state.currentUser) {
                PD.notify('Silakan masuk terlebih dahulu untuk menyimpan sekolah.', 'warning');
                return false;
            }
            var idx = state.savedSchoolIds.indexOf(id);
            if (idx === -1) {
                state.savedSchoolIds.unshift(id);
                PD.notify('Pesantren ditambahkan ke daftar tersimpan.', 'success');
            } else {
                state.savedSchoolIds.splice(idx, 1);
                PD.notify('Pesantren dihapus dari daftar tersimpan.', 'info');
            }
            saveState();
            return idx === -1;
        },

        addCompare: function (schoolId) {
            var id = Number(schoolId);
            if (state.compareIds.indexOf(id) !== -1) {
                PD.notify('Pesantren sudah ada di daftar perbandingan.', 'info');
                return false;
            }
            if (state.compareIds.length >= 3) {
                PD.notify('Maksimal 3 pesantren untuk dibandingkan.', 'warning');
                return false;
            }
            state.compareIds.push(id);
            saveState();
            PD.notify('Pesantren ditambahkan ke perbandingan (' + state.compareIds.length + '/3).', 'success');
            return true;
        },

        removeCompare: function (schoolId) {
            var id = Number(schoolId);
            state.compareIds = state.compareIds.filter(function (x) { return x !== id; });
            saveState();
            PD.notify('Pesantren dihapus dari perbandingan.', 'info');
        },

        trackRecentSchool: function (schoolId) {
            var id = Number(schoolId);
            state.recentSchoolIds = [id].concat(state.recentSchoolIds.filter(function (x) { return x !== id; })).slice(0, 4);
            saveState();
        },

        createDonation: function (campaignId, payload) {
            var id = 'DON-2026-' + Math.floor(200 + Math.random() * 799);
            var donation = {
                id: id,
                campaign_id: Number(campaignId),
                user_id: state.currentUser ? state.currentUser.id : null,
                donor_name: String(payload.donor_name || 'Hamba Allah').trim(),
                donor_email: String(payload.donor_email || '').trim(),
                donor_phone: String(payload.donor_phone || '').trim(),
                amount: Math.max(10000, Number(payload.amount) || 50000),
                donor_message: String(payload.donor_message || '').trim(),
                status: 'pending',
                created_at: new Date().toISOString()
            };
            state.donations.unshift(donation);
            saveState();
            return donation;
        },

        completeDonation: function (donationId, status) {
            var donation = PD.store.getDonationById(donationId);
            if (!donation) return null;
            var wasPaid = donation.status === 'paid';
            donation.status = status;
            if (status === 'paid' && !wasPaid) {
                donation.paid_at = new Date().toISOString();
                var campaign = PD.store.getCampaignById(donation.campaign_id);
                if (campaign) {
                    campaign.current_amount = Number(campaign.current_amount || 0) + Number(donation.amount || 0);
                }
            }
            saveState();
            return donation;
        },

        createBimbelBooking: function (mentorId, payload) {
            var mentor = PD.store.getMentorById(mentorId);
            if (!mentor) return null;
            var id = 'BMB-2026-' + Math.floor(100 + Math.random() * 899);
            var booking = {
                id: id,
                mentor_id: Number(mentorId),
                client_name: String(payload.client_name || '').trim(),
                client_email: String(payload.client_email || '').trim(),
                client_whatsapp: String(payload.client_whatsapp || '').trim(),
                amount: mentor.price,
                status: 'pending',
                created_at: new Date().toISOString(),
                paid_at: null
            };
            state.mentorBookings.unshift(booking);
            saveState();
            return booking;
        },

        completeBimbelBooking: function (bookingId, status) {
            var booking = PD.store.getBookingById(bookingId);
            if (!booking) return null;
            booking.status = status;
            if (status === 'paid') {
                booking.paid_at = new Date().toISOString();
            }
            saveState();
            return booking;
        },

        saveApplicationDraft: function (draft) {
            state.applicationDraft = Object.assign({}, draft);
            saveState();
            PD.notify('Draft pendaftaran berhasil disimpan.', 'success');
        },

        submitApplication: function (payload) {
            var school = PD.store.getSchoolById(payload.school_id) || state.schools[0];
            var seq = String(state.applications.length + 1).padStart(3, '0');
            var id = 'APP-2026-' + seq;
            var regFee = Number(school.registration_fee || 250000);
            var spp = Number(school.spp_monthly || 1200000);
            var asrama = Number(school.asrama_monthly || 0);
            var breakdown = {
                biaya_pendaftaran: regFee,
                spp_bulan_pertama: spp
            };
            if (asrama > 0) breakdown.asrama_bulan_pertama = asrama;
            var total = regFee + spp + asrama;

            var app = {
                id: id,
                school_id: school.id,
                user_id: state.currentUser ? state.currentUser.id : null,
                student_name: payload.student_name,
                student_nik: payload.student_nik || '',
                student_gender: payload.student_gender || '',
                student_birth_place: payload.student_birth_place || '',
                student_birth_date: payload.student_birth_date || '',
                student_address: payload.student_address || '',
                previous_school: payload.previous_school || '',
                target_jenjang: payload.target_jenjang || 'SMP',
                parent_name: payload.parent_name,
                parent_email: payload.parent_email,
                parent_phone: payload.parent_phone,
                parent_whatsapp: payload.parent_whatsapp || payload.parent_phone,
                notes: payload.notes || '',
                documents: Array.isArray(payload.documents) && payload.documents.length ? payload.documents : ['Kartu_Keluarga.pdf', 'Akta_Kelahiran.pdf'],
                status: 'payment_pending',
                admin_note: '',
                created_at: new Date().toISOString(),
                payment: {
                    id: 'PAY-2026-' + seq,
                    external_id: 'XND-INV-' + id,
                    provider: 'xendit',
                    payment_method: 'Menunggu Pembayaran',
                    status: 'pending',
                    paid_at: null,
                    breakdown: breakdown,
                    amount: total
                }
            };
            state.applications.unshift(app);
            state.applicationDraft = null;
            saveState();
            return app;
        },

        payApplication: function (appId, method) {
            var app = PD.store.getApplicationById(appId);
            if (!app) return null;
            app.status = 'paid';
            app.payment.status = 'paid';
            app.payment.provider = method === 'manual' ? 'manual' : 'xendit';
            app.payment.payment_method = method === 'manual' ? 'Manual / Tunai (Admin)' : 'Xendit Virtual Account (Simulasi)';
            app.payment.paid_at = new Date().toISOString();
            saveState();
            PD.notify('Pembayaran pendaftaran ' + app.id + ' berhasil dikonfirmasi (TERBAYAR).', 'success');
            return app;
        },

        adminUpdateApplicationStatus: function (appId, status, note) {
            var app = PD.store.getApplicationById(appId);
            if (!app) return null;
            app.status = status;
            if (note !== undefined) app.admin_note = note;
            if (status === 'paid' && app.payment && app.payment.status !== 'paid') {
                app.payment.status = 'paid';
                app.payment.provider = 'manual';
                app.payment.payment_method = 'Manual / Tunai (Admin)';
                app.payment.paid_at = new Date().toISOString();
            }
            saveState();
            PD.notify('Status pendaftaran ' + app.id + ' diubah menjadi ' + (PD.STATUS_META[status] ? PD.STATUS_META[status].label : status) + '.', 'success');
            return app;
        },

        adminToggleSchoolOpen: function (schoolId) {
            var school = PD.store.getSchoolById(schoolId);
            if (!school) return null;
            school.registration_open = !school.registration_open;
            school.badge = school.registration_open ? 'Pendaftaran Buka' : null;
            saveState();
            PD.notify(school.name + ': Pendaftaran ' + (school.registration_open ? 'DIBUKA' : 'DITUTUP') + '.', 'success');
            return school;
        },

        adminAddSchool: function (data) {
            var nextId = state.schools.reduce(function (max, s) { return Math.max(max, Number(s.id) || 0); }, 0) + 1;
            var school = {
                id: nextId,
                name: String(data.name || 'Pesantren Baru').trim(),
                slug: PD.slugify(data.name || 'pesantren-' + nextId) + '-' + nextId,
                type: data.type || 'Pesantren Modern',
                jenjang: Array.isArray(data.jenjang) && data.jenjang.length ? data.jenjang : ['SMP', 'SMA'],
                city: String(data.city || 'Bandung').trim(),
                province: String(data.province || 'Jawa Barat').trim(),
                address: String(data.address || '').trim(),
                latitude: Number(data.latitude) || -6.8587,
                longitude: Number(data.longitude) || 107.5928,
                whatsapp_e164: String(data.whatsapp_e164 || '+6281122334455').trim(),
                short_desc: String(data.short_desc || 'Lembaga pendidikan Islam unggulan.').trim(),
                description: String(data.description || data.short_desc || 'Lembaga pendidikan Islam unggulan.').trim(),
                rating: 4.8,
                reviews_count: 1,
                students_count: Number(data.students_count) || 350,
                teacher_ratio: '1:12',
                founded_year: 2020,
                is_boarding: true,
                registration_open: true,
                is_featured: false,
                accreditation: 'A',
                image: 'assets/images/schools/darussalam.jpg',
                badge: 'Pendaftaran Buka',
                tags: [data.type || 'Pesantren Modern', 'Tahfidz Quran'],
                alumni_stats: { 'Kelulusan': '100%' },
                registration_fee: Number(data.registration_fee) || 250000,
                uang_pangkal: Number(data.uang_pangkal) || 15000000,
                spp_monthly: Number(data.spp_monthly) || 1500000,
                asrama_monthly: Number(data.asrama_monthly) || 800000,
                seragam_fee: Number(data.seragam_fee) || 1200000,
                ekskul_fee: Number(data.ekskul_fee) || 1000000,
                study_tour_fee: Number(data.study_tour_fee) || 1000000,
                facilities: ['Masjid Utama', 'Asrama AC', 'Perpustakaan Digital'],
                programs: ['Tahfidz Quran', 'Leadership & Dakwah'],
                achievements: []
            };
            state.schools.unshift(school);
            saveState();
            PD.notify('Sekolah "' + school.name + '" berhasil ditambahkan.', 'success');
            return school;
        },

        adminToggleCampaignFeatured: function (campaignId) {
            var campaign = PD.store.getCampaignById(campaignId);
            if (!campaign) return null;
            campaign.is_featured = !campaign.is_featured;
            saveState();
            PD.notify('Status unggulan kampanye diperbarui.', 'info');
            return campaign;
        },

        addSubscriber: function (email) {
            var clean = String(email || '').trim().toLowerCase();
            if (!clean || clean.indexOf('@') === -1) {
                PD.notify('Masukkan alamat email yang valid.', 'warning');
                return false;
            }
            if (state.subscribers.some(function (s) { return s.email === clean; })) {
                PD.notify('Email sudah terdaftar di newsletter.', 'info');
                return true;
            }
            state.subscribers.unshift({ email: clean, created_at: new Date().toISOString() });
            saveState();
            PD.notify('Terima kasih telah berlangganan newsletter Pesantrends!', 'success');
            return true;
        }
    };

    /* Toast Notification helper */
    PD.notify = function (message, type) {
        var wrap = document.getElementById('demo-toast-wrap');
        if (!wrap) return;
        var el = document.createElement('div');
        el.className = 'demo-toast demo-toast--' + (type || 'info');
        el.setAttribute('role', 'status');
        el.innerHTML = '<span>' + PD.escapeHtml(message) + '</span><button type="button" aria-label="Tutup">&times;</button>';
        wrap.appendChild(el);
        var close = function () {
            el.style.opacity = '0';
            el.style.transition = 'opacity 0.18s ease';
            setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 190);
        };
        el.querySelector('button').addEventListener('click', close);
        setTimeout(close, 3600);
    };
})();
