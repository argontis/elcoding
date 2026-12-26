(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  var STORAGE_KEY = 'simklinik_demo_state_v1';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function todayISO() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function nowISO() {
    var d = new Date();
    var pad = function (n) { return String(n).padStart(2, '0'); };
    return (
      d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
    );
  }

  function loadData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.pengaturan && Array.isArray(parsed.antrian)) {
          return parsed;
        }
      }
    } catch (e) {
      // ignore storage errors on restricted file:// origins
    }
    return clone(NS.SEED_DATA);
  }

  var state = {
    data: loadData(),
    session: { role: 'admin', id: 1, name: 'Rina Kusuma', username: 'admin' },
    mobileFrame: false,
    sidebarCollapsed: false,
    mobileDrawerOpen: false,
    mobileHintShown: false,
    activeTour: null
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    } catch (e) {
      // ignore storage quota / privacy errors
    }
  }

  function nextId(arr) {
    var max = 0;
    for (var i = 0; i < arr.length; i++) {
      var id = Number(arr[i].id) || 0;
      if (id > max) max = id;
    }
    return max + 1;
  }

  // Formatters & Helpers
  NS.escapeHtml = function (str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  NS.formatRupiah = function (amount) {
    var num = Number(amount) || 0;
    return 'Rp ' + Math.round(num).toLocaleString('id-ID');
  };

  NS.formatTanggal = function (dateStr) {
    if (!dateStr) return '-';
    var d = new Date(dateStr.length === 10 ? dateStr + 'T00:00:00' : dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  NS.formatTanggalShort = function (dateStr) {
    if (!dateStr) return '-';
    var d = new Date(dateStr.length === 10 ? dateStr + 'T00:00:00' : dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  NS.formatTanggalWaktu = function (dateStr) {
    if (!dateStr) return '-';
    var d = new Date(dateStr.length === 10 ? dateStr + 'T00:00:00' : dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('id-ID', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  NS.formatWaktu = function (dateStr) {
    var d = dateStr ? new Date(dateStr) : new Date();
    if (isNaN(d.getTime())) return '--:--';
    return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  };

  NS.todayISO = todayISO;

  NS.normalizeWANumber = function (phone) {
    var digits = String(phone || '').replace(/\D/g, '');
    if (digits.startsWith('62')) return digits;
    if (digits.startsWith('0')) return '62' + digits.slice(1);
    return digits ? '62' + digits : '';
  };

  NS.generateWALink = function (phone, message) {
    var norm = NS.normalizeWANumber(phone);
    var base = 'https://wa.me/' + norm;
    return message ? base + '?text=' + encodeURIComponent(message) : base;
  };

  NS.getRoleLabel = function (role) {
    var map = {
      superadmin: 'Super Admin',
      admin: 'Admin',
      dokter: 'Dokter',
      karyawan: 'Karyawan',
      kasir: 'Kasir'
    };
    return map[role] || role;
  };

  NS.getKategoriLabel = function (k) {
    var map = {
      kecantikan: 'Kecantikan', medis: 'Medis', konsultasi: 'Konsultasi',
      skincare: 'Skincare', obat: 'Obat', suplemen: 'Suplemen', lainnya: 'Lainnya'
    };
    return map[k] || k;
  };

  NS.getHariLabel = function (h) {
    var map = { senin: 'Senin', selasa: 'Selasa', rabu: 'Rabu', kamis: 'Kamis', jumat: 'Jumat', sabtu: 'Sabtu' };
    return map[h] || h;
  };

  NS.getMetodeLabel = function (m) {
    var map = { tunai: 'Tunai', transfer: 'Transfer', qris: 'QRIS', debit: 'Debit' };
    return map[m] || m;
  };

  NS.getDashboardRoute = function (role) {
    var map = {
      admin: '/admin/dashboard',
      superadmin: '/admin/dashboard',
      dokter: '/dokter/dashboard',
      karyawan: '/karyawan/dashboard',
      kasir: '/kasir/dashboard'
    };
    return map[role] || '/admin/dashboard';
  };

  var DEMO_USERS = {
    admin: { role: 'admin', id: 1, name: 'Rina Kusuma', username: 'admin' },
    dokter: { role: 'dokter', id: 2, name: 'dr. Nadia Prameswari, Sp.DVE', username: 'dr.nadia' },
    karyawan: { role: 'karyawan', id: 5, name: 'Siti Rahmawati', username: 'karyawan' },
    kasir: { role: 'kasir', id: 6, name: 'Budi Santoso', username: 'kasir' }
  };

  NS.store = {
    getState: function () { return state; },
    getData: function () { return state.data; },
    getSession: function () { return state.session; },

    switchRole: function (role) {
      if (DEMO_USERS[role]) {
        state.session = clone(DEMO_USERS[role]);
        state.mobileDrawerOpen = false;
      }
    },

    login: function (username, password) {
      var u = String(username || '').trim().toLowerCase();
      var found = state.data.pengguna.find(function (p) {
        return p.username.toLowerCase() === u && p.is_aktif === 1;
      });
      if (!found || !password) return null;
      state.session = {
        role: found.role,
        id: found.id,
        name: found.nama_lengkap,
        username: found.username
      };
      return state.session;
    },

    logout: function () {
      state.mobileDrawerOpen = false;
      NS.navigate('/login');
    },

    resetDemo: function () {
      state.data = clone(NS.SEED_DATA);
      persist();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      if (NS.ui && NS.ui.toast) {
        NS.ui.toast('Data demo berhasil direset ke kondisi awal', 'info');
      }
      if (NS.render) NS.render();
    },

    // Pasien & Pendaftaran
    createPasien: function (payload) {
      var id = nextId(state.data.pasien);
      var rm = 'RM-2026-' + String(id).padStart(4, '0');
      var item = {
        id: id,
        no_rekam_medis: rm,
        nik: payload.nik || '-',
        nama_lengkap: payload.nama_lengkap,
        tempat_lahir: payload.tempat_lahir || '',
        tanggal_lahir: payload.tanggal_lahir || '',
        jenis_kelamin: payload.jenis_kelamin || 'P',
        alamat: payload.alamat || '',
        no_telepon: payload.no_telepon || '',
        no_whatsapp: payload.no_whatsapp || payload.no_telepon || '',
        golongan_darah: payload.golongan_darah || 'tidak_diketahui',
        alergi: payload.alergi || 'Tidak ada',
        catatan_kulit: payload.catatan_kulit || ''
      };
      state.data.pasien.unshift(item);
      persist();
      return item;
    },

    createPendaftaran: function (payload) {
      var pasien = state.data.pasien.find(function (p) { return p.id === Number(payload.id_pasien); });
      var dokter = state.data.dokter.find(function (d) { return d.id === Number(payload.id_dokter); });
      var layanan = state.data.layanan.find(function (l) { return l.id === Number(payload.id_layanan); });
      var id = nextId(state.data.antrian);
      var todayCount = state.data.antrian.filter(function (a) { return a.tanggal === todayISO(); }).length;
      var noAntrian = 'A-' + String(todayCount + 1).padStart(3, '0');
      var row = {
        id: id,
        no_antrian: noAntrian,
        tanggal: todayISO(),
        created_at: nowISO(),
        id_pasien: pasien ? pasien.id : 0,
        nama_pasien: pasien ? pasien.nama_lengkap : 'Pasien',
        no_rekam_medis: pasien ? pasien.no_rekam_medis : '-',
        no_whatsapp: pasien ? pasien.no_whatsapp : '',
        id_dokter: dokter ? dokter.id : 0,
        nama_dokter: dokter ? dokter.nama_lengkap : '-',
        id_layanan: layanan ? layanan.id : 0,
        nama_layanan: layanan ? layanan.nama_layanan : '-',
        keluhan_utama: payload.keluhan_utama || '',
        jenis_kunjungan: payload.jenis_kunjungan || 'baru',
        status: 'menunggu',
        catatan: payload.catatan || '',
        id_rme: null,
        status_rme: null,
        id_paket: null,
        nama_paket: null,
        total_kunjungan: 0,
        sisa_kunjungan: 0,
        has_invoice: 0
      };
      state.data.antrian.push(row);
      persist();
      return row;
    },

    updateAntrianStatus: function (id, status) {
      var row = state.data.antrian.find(function (a) { return a.id === Number(id); });
      if (!row) return false;
      row.status = status;
      persist();
      return true;
    },

    recordPaketKunjungan: function (id) {
      var row = state.data.antrian.find(function (a) { return a.id === Number(id); });
      if (!row || !row.sisa_kunjungan || row.sisa_kunjungan <= 0) return null;
      row.sisa_kunjungan -= 1;
      row.last_visit_date = todayISO();
      persist();
      return row;
    },

    // RME
    getOrFindRMEByPendaftaran: function (idPendaftaran) {
      return state.data.rme.find(function (r) { return Number(r.id_pendaftaran) === Number(idPendaftaran); }) || null;
    },

    saveRMEDraft: function (payload) {
      var existing = null;
      if (payload.id) {
        existing = state.data.rme.find(function (r) { return r.id === Number(payload.id); });
      }
      if (!existing && payload.id_pendaftaran) {
        existing = state.data.rme.find(function (r) { return Number(r.id_pendaftaran) === Number(payload.id_pendaftaran); });
      }

      var ant = state.data.antrian.find(function (a) { return a.id === Number(payload.id_pendaftaran); });
      var du = payload.diagnosa_utama || null;
      var ds = payload.diagnosa_sekunder || null;

      if (existing) {
        existing.subjektif = payload.subjektif;
        existing.objektif = payload.objektif;
        existing.assesment = payload.assesment;
        existing.plan = payload.plan;
        existing.kondisi_masuk = payload.kondisi_masuk;
        existing.kondisi_keluar = payload.kondisi_keluar;
        existing.instruksi_tindak_lanjut = payload.instruksi_tindak_lanjut;
        existing.kode_diagnosa_utama = du ? du.kode_icd10 : '';
        existing.nama_diagnosa_utama = du ? du.nama_diagnosa : '';
        existing.kode_diagnosa_sekunder = ds ? ds.kode_icd10 : '';
        existing.nama_diagnosa_sekunder = ds ? ds.nama_diagnosa : '';
        existing.updated_at = nowISO();
        persist();
        return existing;
      }

      var id = nextId(state.data.rme);
      var created = {
        id: id,
        id_pendaftaran: ant ? ant.id : Number(payload.id_pendaftaran),
        id_pasien: ant ? ant.id_pasien : 0,
        id_dokter: ant ? ant.id_dokter : 0,
        nama_pasien: ant ? ant.nama_pasien : 'Pasien',
        no_rekam_medis: ant ? ant.no_rekam_medis : '-',
        nama_dokter: ant ? ant.nama_dokter : 'Dokter',
        kode_diagnosa_utama: du ? du.kode_icd10 : '',
        nama_diagnosa_utama: du ? du.nama_diagnosa : '',
        kode_diagnosa_sekunder: ds ? ds.kode_icd10 : '',
        nama_diagnosa_sekunder: ds ? ds.nama_diagnosa : '',
        subjektif: payload.subjektif || '',
        objektif: payload.objektif || '',
        assesment: payload.assesment || '',
        plan: payload.plan || '',
        kondisi_masuk: payload.kondisi_masuk || '',
        kondisi_keluar: payload.kondisi_keluar || '',
        instruksi_tindak_lanjut: payload.instruksi_tindak_lanjut || '',
        status: 'draft',
        updated_at: nowISO(),
        tindakan: [],
        resep: { id: id, items: [] }
      };
      state.data.rme.unshift(created);
      if (ant) {
        ant.id_rme = created.id;
        ant.status_rme = 'draft';
      }
      persist();
      return created;
    },

    addTindakan: function (rmeId, payload) {
      var rme = state.data.rme.find(function (r) { return r.id === Number(rmeId); });
      if (!rme) return null;
      var newItem;
      if (payload.isPaket) {
        var pkt = state.data.paket_layanan.find(function (p) { return p.id === Number(payload.id_paket_layanan); });
        if (!pkt) return null;
        newItem = {
          id: nextId(rme.tindakan),
          id_paket_layanan: pkt.id,
          nama_layanan: pkt.nama_paket + ' (' + pkt.total_kunjungan + 'x)',
          harga_saat_itu: pkt.harga_total,
          keterangan: payload.keterangan || 'Paket Multi-Kunjungan'
        };
        var ant = state.data.antrian.find(function (a) { return a.id === rme.id_pendaftaran; });
        if (ant) {
          ant.id_paket = pkt.id;
          ant.nama_paket = pkt.nama_paket;
          ant.total_kunjungan = pkt.total_kunjungan;
          ant.sisa_kunjungan = Math.max(0, pkt.total_kunjungan - 1);
        }
      } else {
        var lay = state.data.layanan.find(function (l) { return l.id === Number(payload.id_layanan); });
        if (!lay) return null;
        newItem = {
          id: nextId(rme.tindakan),
          id_layanan: lay.id,
          nama_layanan: lay.nama_layanan,
          harga_saat_itu: lay.harga,
          keterangan: payload.keterangan || ''
        };
      }
      rme.tindakan.push(newItem);
      rme.updated_at = nowISO();
      persist();
      return newItem;
    },

    deleteTindakan: function (rmeId, tindakanId) {
      var rme = state.data.rme.find(function (r) { return r.id === Number(rmeId); });
      if (!rme) return;
      rme.tindakan = rme.tindakan.filter(function (t) { return t.id !== Number(tindakanId); });
      persist();
    },

    addResepItem: function (rmeId, payload) {
      var rme = state.data.rme.find(function (r) { return r.id === Number(rmeId); });
      var prod = state.data.produk.find(function (p) { return p.id === Number(payload.id_produk); });
      if (!rme || !prod) return null;
      if (!rme.resep) rme.resep = { id: rme.id, items: [] };
      var qty = Math.max(1, Number(payload.jumlah) || 1);
      var item = {
        id: nextId(rme.resep.items),
        id_produk: prod.id,
        nama_produk: prod.nama_produk,
        jumlah: qty,
        dosis: payload.dosis || '',
        aturan_pakai: payload.aturan_pakai || '',
        keterangan: payload.keterangan || '',
        harga_jual: prod.harga_jual,
        stok: prod.stok
      };
      rme.resep.items.push(item);
      rme.updated_at = nowISO();
      persist();
      return { item: item, stokWarning: qty > prod.stok, stokTersisa: prod.stok };
    },

    deleteResepItem: function (rmeId, itemId) {
      var rme = state.data.rme.find(function (r) { return r.id === Number(rmeId); });
      if (!rme || !rme.resep) return;
      rme.resep.items = rme.resep.items.filter(function (i) { return i.id !== Number(itemId); });
      persist();
    },

    finalisasiRME: function (rmeId) {
      var rme = state.data.rme.find(function (r) { return r.id === Number(rmeId); });
      if (!rme) return false;
      rme.status = 'final';
      rme.updated_at = nowISO();
      var ant = state.data.antrian.find(function (a) { return a.id === rme.id_pendaftaran; });
      if (ant) {
        ant.status = 'selesai';
        ant.status_rme = 'final';
        ant.id_rme = rme.id;
      }
      // Deduct product stock for prescribed items
      if (rme.resep && Array.isArray(rme.resep.items)) {
        rme.resep.items.forEach(function (ri) {
          var prod = state.data.produk.find(function (p) { return p.id === Number(ri.id_produk); });
          if (prod) {
            prod.stok = Math.max(0, prod.stok - ri.jumlah);
            ri.stok = prod.stok;
          }
        });
      }
      persist();
      return true;
    },

    // Invoice & Kasir
    generateInvoice: function (idPendaftaran) {
      var ant = state.data.antrian.find(function (a) { return a.id === Number(idPendaftaran); });
      if (!ant) return null;
      var existing = state.data.invoices.find(function (i) { return Number(i.id_pendaftaran) === ant.id; });
      if (existing) return existing;

      var rme = ant.id_rme ? state.data.rme.find(function (r) { return r.id === ant.id_rme; }) : null;
      var pasien = state.data.pasien.find(function (p) { return p.id === ant.id_pasien; });
      var items = [];
      var itemSeq = 1;

      if (rme && rme.tindakan && rme.tindakan.length > 0) {
        rme.tindakan.forEach(function (t) {
          items.push({
            id: itemSeq++, jenis: 'tindakan', nama_item: t.nama_layanan,
            qty: 1, harga_satuan: t.harga_saat_itu, subtotal: t.harga_saat_itu
          });
        });
      } else {
        var lay = state.data.layanan.find(function (l) { return l.id === ant.id_layanan; });
        var price = lay ? lay.harga : 150000;
        items.push({
          id: itemSeq++, jenis: 'layanan', nama_item: ant.nama_layanan || 'Layanan Klinik',
          qty: 1, harga_satuan: price, subtotal: price
        });
      }

      if (rme && rme.resep && rme.resep.items) {
        rme.resep.items.forEach(function (ri) {
          items.push({
            id: itemSeq++, jenis: 'produk', nama_item: ri.nama_produk,
            qty: ri.jumlah, harga_satuan: ri.harga_jual, subtotal: ri.jumlah * ri.harga_jual
          });
        });
      }

      var subtotal = items.reduce(function (s, it) { return s + it.subtotal; }, 0);
      var id = nextId(state.data.invoices);
      var inv = {
        id: id,
        no_invoice: 'INV-2026-' + String(id).padStart(4, '0'),
        id_pendaftaran: ant.id,
        id_karyawan: state.session ? state.session.id : 6,
        nama_pasien: ant.nama_pasien,
        no_rekam_medis: ant.no_rekam_medis,
        alamat_pasien: pasien ? pasien.alamat : '-',
        no_whatsapp: ant.no_whatsapp,
        nama_dokter: ant.nama_dokter,
        nama_karyawan: state.session ? state.session.name : 'Kasir',
        subtotal: subtotal,
        diskon: 0,
        total: subtotal,
        total_dibayar: 0,
        status: 'belum_bayar',
        created_at: nowISO(),
        items: items,
        pembayaran: []
      };
      state.data.invoices.unshift(inv);
      ant.has_invoice = 1;
      persist();
      return inv;
    },

    generateAllPendingInvoices: function () {
      var self = this;
      var pending = state.data.antrian.filter(function (a) { return a.status === 'selesai' && !a.has_invoice; });
      var created = [];
      pending.forEach(function (p) {
        var inv = self.generateInvoice(p.id);
        if (inv) created.push(inv);
      });
      return created;
    },

    applyInvoiceDiskon: function (invoiceId, persen) {
      var inv = state.data.invoices.find(function (i) { return i.id === Number(invoiceId); });
      if (!inv) return { ok: false, error: 'Invoice tidak ditemukan' };
      var p = Number(persen) || 0;
      if (p < 0 || p > 100) return { ok: false, error: 'Persentase diskon harus 0 - 100%' };
      var limit = state.data.pengaturan.batas_diskon_karyawan || 20;
      if (state.session && state.session.role === 'karyawan' && p > limit) {
        return { ok: false, error: 'Batas maksimal diskon karyawan adalah ' + limit + '% (atur di Pengaturan Admin)' };
      }
      inv.diskon = Math.round((p / 100) * inv.subtotal);
      inv.total = Math.max(0, inv.subtotal - inv.diskon);
      if (inv.total_dibayar >= inv.total && inv.total > 0) inv.status = 'lunas';
      persist();
      return { ok: true, invoice: inv };
    },

    addPembayaran: function (invoiceId, entries) {
      var inv = state.data.invoices.find(function (i) { return i.id === Number(invoiceId); });
      if (!inv) return { ok: false, error: 'Invoice tidak ditemukan' };
      var valid = entries.filter(function (e) { return Number(e.nominal) > 0; });
      if (valid.length === 0) return { ok: false, error: 'Masukkan nominal pembayaran yang valid' };

      var sisa = Math.max(0, inv.total - (inv.total_dibayar || 0));
      var sum = 0;
      valid.forEach(function (entry, idx) {
        var nom = Number(entry.nominal);
        sum += nom;
        var isLast = idx === valid.length - 1;
        var kembalian = (isLast && sum > sisa) ? (sum - sisa) : 0;
        inv.pembayaran.push({
          id: nextId(inv.pembayaran),
          metode: entry.metode,
          nominal: nom,
          kembalian: kembalian,
          waktu_bayar: nowISO(),
          nama_karyawan: state.session ? state.session.name : 'Kasir'
        });
      });

      inv.total_dibayar = Math.min(inv.total, (inv.total_dibayar || 0) + sum);
      if (inv.total_dibayar >= inv.total) {
        inv.status = 'lunas';
      }
      persist();
      return { ok: true, invoice: inv, lunas: inv.status === 'lunas' };
    },

    // Follow-Up WA
    createFollowUp: function (payload) {
      var pasien = state.data.pasien.find(function (p) { return p.id === Number(payload.id_pasien); });
      var row = {
        id: nextId(state.data.followup),
        id_pasien: pasien ? pasien.id : 0,
        nama_pasien: pasien ? pasien.nama_lengkap : 'Pasien',
        no_whatsapp: payload.no_whatsapp || (pasien ? pasien.no_whatsapp : ''),
        jenis: payload.jenis || 'konfirmasi',
        pesan: payload.pesan || '',
        status: 'menunggu',
        tanggal_kirim: null
      };
      state.data.followup.unshift(row);
      persist();
      return row;
    },

    markFollowUpTerkirim: function (id) {
      var row = state.data.followup.find(function (f) { return f.id === Number(id); });
      if (!row) return false;
      row.status = 'terkirim';
      row.tanggal_kirim = nowISO();
      persist();
      return true;
    },

    // Master CRUD helper
    upsertMaster: function (collection, item) {
      var list = state.data[collection];
      if (!Array.isArray(list)) return null;
      if (item.id) {
        var idx = list.findIndex(function (x) { return x.id === Number(item.id); });
        if (idx >= 0) {
          list[idx] = Object.assign({}, list[idx], item);
          persist();
          return list[idx];
        }
      }
      var created = Object.assign({}, item, { id: nextId(list) });
      list.unshift(created);
      persist();
      return created;
    },

    deleteMaster: function (collection, id) {
      var list = state.data[collection];
      if (!Array.isArray(list)) return;
      state.data[collection] = list.filter(function (x) { return x.id !== Number(id); });
      persist();
    },

    updatePengaturan: function (payload) {
      state.data.pengaturan = Object.assign({}, state.data.pengaturan, payload);
      persist();
      return state.data.pengaturan;
    },

    // Analytics selectors (computed live from store!)
    computeLaporanFromInvoices: function (invoices) {
      var totalPendapatan = 0;
      var metodeMap = {};
      var dokterMap = {};
      var katLayananMap = {};
      var katProdukMap = {};
      var topLayananMap = {};
      var topProdukMap = {};
      var perHariMap = {};

      invoices.forEach(function (inv) {
        if (inv.status === 'batal') return;
        if (inv.status === 'lunas') {
          totalPendapatan += Number(inv.total) || 0;
        }
        var day = String(inv.created_at || '').slice(0, 10);
        if (!perHariMap[day]) perHariMap[day] = { hari: day, jumlah_invoice: 0, pendapatan: 0 };
        perHariMap[day].jumlah_invoice += 1;
        if (inv.status === 'lunas') perHariMap[day].pendapatan += Number(inv.total) || 0;

        (inv.pembayaran || []).forEach(function (p) {
          var net = (Number(p.nominal) || 0) - (Number(p.kembalian) || 0);
          metodeMap[p.metode] = (metodeMap[p.metode] || 0) + Math.max(0, net);
        });

        var dk = inv.nama_dokter || 'Lainnya';
        if (!dokterMap[dk]) dokterMap[dk] = { nama_dokter: dk, jumlah_pasien: 0, total_pendapatan: 0 };
        dokterMap[dk].jumlah_pasien += 1;
        if (inv.status === 'lunas') dokterMap[dk].total_pendapatan += Number(inv.total) || 0;

        (inv.items || []).forEach(function (it) {
          if (it.jenis === 'produk') {
            var prod = state.data.produk.find(function (p) { return p.nama_produk === it.nama_item; });
            var pk = prod ? prod.kategori : 'lainnya';
            if (!katProdukMap[pk]) katProdukMap[pk] = { kategori: pk, jumlah: 0, total: 0 };
            katProdukMap[pk].jumlah += Number(it.qty) || 1;
            katProdukMap[pk].total += Number(it.subtotal) || 0;

            if (!topProdukMap[it.nama_item]) topProdukMap[it.nama_item] = { nama: it.nama_item, kategori: pk, jumlah: 0, total: 0 };
            topProdukMap[it.nama_item].jumlah += Number(it.qty) || 1;
            topProdukMap[it.nama_item].total += Number(it.subtotal) || 0;
          } else {
            var lay = state.data.layanan.find(function (l) { return l.nama_layanan === it.nama_item; });
            var lk = lay ? lay.kategori : (it.nama_item.indexOf('Paket') >= 0 ? 'kecantikan' : 'medis');
            if (!katLayananMap[lk]) katLayananMap[lk] = { kategori: lk, jumlah: 0, total: 0 };
            katLayananMap[lk].jumlah += Number(it.qty) || 1;
            katLayananMap[lk].total += Number(it.subtotal) || 0;

            if (!topLayananMap[it.nama_item]) topLayananMap[it.nama_item] = { nama: it.nama_item, kategori: lk, jumlah: 0, total: 0 };
            topLayananMap[it.nama_item].jumlah += Number(it.qty) || 1;
            topLayananMap[it.nama_item].total += Number(it.subtotal) || 0;
          }
        });
      });

      var perMetode = Object.keys(metodeMap).map(function (k) { return { metode: k, total: metodeMap[k] }; });
      var perDokter = Object.keys(dokterMap).map(function (k) {
        var d = dokterMap[k];
        return {
          nama_dokter: d.nama_dokter,
          jumlah_pasien: d.jumlah_pasien,
          total_pendapatan: d.total_pendapatan,
          rata_rata: d.jumlah_pasien ? Math.round(d.total_pendapatan / d.jumlah_pasien) : 0
        };
      }).sort(function (a, b) { return b.total_pendapatan - a.total_pendapatan; });
      var perKategoriLayanan = Object.keys(katLayananMap).map(function (k) { return katLayananMap[k]; });
      var perKategoriProduk = Object.keys(katProdukMap).map(function (k) { return katProdukMap[k]; });
      var topLayanan = Object.keys(topLayananMap).map(function (k) { return topLayananMap[k]; }).sort(function (a, b) { return b.total - a.total; });
      var topProduk = Object.keys(topProdukMap).map(function (k) { return topProdukMap[k]; }).sort(function (a, b) { return b.total - a.total; });
      var perHari = Object.keys(perHariMap).sort().map(function (k) { return perHariMap[k]; });

      return {
        total_pendapatan: totalPendapatan,
        total_invoice: invoices.length,
        per_metode: perMetode,
        per_dokter: perDokter,
        per_kategori_layanan: perKategoriLayanan,
        per_kategori_produk: perKategoriProduk,
        top_layanan: topLayanan,
        top_produk: topProduk,
        per_hari: perHari,
        invoices: invoices
      };
    },

    getDashboardStats: function (role) {
      var ants = state.data.antrian;
      if (role === 'dokter' && state.session) {
        var docName = state.session.name;
        var filtered = ants.filter(function (a) { return a.nama_dokter === docName; });
        if (filtered.length > 0) ants = filtered;
      }
      var todayInvs = state.data.invoices.filter(function (i) { return String(i.created_at).slice(0, 10) === todayISO() && i.status === 'lunas'; });
      var totalPendapatan = todayInvs.reduce(function (s, i) { return s + (Number(i.total) || 0); }, 0);
      var unpaidCount = state.data.invoices.filter(function (i) { return i.status === 'belum_bayar'; }).length;

      return {
        total_antrian: ants.length,
        menunggu: ants.filter(function (a) { return a.status === 'menunggu'; }).length,
        dipanggil: ants.filter(function (a) { return a.status === 'dipanggil'; }).length,
        selesai: ants.filter(function (a) { return a.status === 'selesai'; }).length,
        total_pendapatan: totalPendapatan,
        invoice_menunggu: unpaidCount
      };
    }
  };
})();
