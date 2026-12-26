/* ==========================================================
   Slawi Run Demo — Offline Utilities & Formatters
   ========================================================== */
(function () {
  window.SlawiRunDemo = window.SlawiRunDemo || {};

  const MONTHS_ID = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
  ];

  const MONTHS_FULL_ID = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];

  const SHIRT_SIZES = [
    { size: 'XXS', value: 'XXS', variant: '-', width: '46', length: '60', isSport: false },
    { size: 'XS', value: 'XS-sport', variant: 'Sport', width: '46', length: '60', isSport: true },
    { size: 'S', value: 'S-sport', variant: 'Sport', width: '48', length: '62', isSport: true },
    { size: 'M', value: 'M-sport', variant: 'Sport', width: '50', length: '65', isSport: true },
    { size: 'L', value: 'L-sport', variant: 'Sport', width: '52', length: '68', isSport: true },
    { size: 'XL', value: 'XL-sport', variant: 'Sport', width: '54', length: '70', isSport: true },
    { size: '2XL', value: '2XL-sport', variant: 'Sport', width: '56', length: '72', isSport: true },
    { size: '3XL', value: '3XL-sport', variant: 'Sport', width: '58', length: '74', isSport: true },
    { size: '4XL', value: '4XL-sport', variant: 'Sport', width: '60', length: '78', isSport: true },
  ];

  function escapeHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRupiah(amount) {
    const num = Math.round(Number(amount) || 0);
    return 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function formatNumber(n) {
    return Math.round(Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function formatDateID(isoDate, useFullMonth) {
    if (!isoDate) return '-';
    const d = new Date(isoDate);
    if (isNaN(d.getTime())) return String(isoDate);
    const months = useFullMonth ? MONTHS_FULL_ID : MONTHS_ID;
    return `${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`;
  }

  function formatDateTimeID(isoDateTime) {
    if (!isoDateTime) return '-';
    const d = new Date(isoDateTime);
    if (isNaN(d.getTime())) return String(isoDateTime);
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${String(d.getDate()).padStart(2, '0')} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()} ${hh}:${mm}`;
  }

  function formatShortTimeID(isoDateTime) {
    if (!isoDateTime) return '-';
    const d = new Date(isoDateTime);
    if (isNaN(d.getTime())) return '-';
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function slugify(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'event-' + Date.now();
  }

  function randomCode(len) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < len; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function generateInvoice() {
    const now = new Date();
    const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    return `INV-${ymd}-${randomCode(6)}`;
  }

  function generateToken() {
    return (randomCode(8) + randomCode(8) + randomCode(8)).toLowerCase();
  }

  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  /**
   * Generates a crisp deterministic inline SVG QR matrix (25x25 modules)
   * with authentic finder patterns, timing patterns & separators — 100% offline.
   */
  function generateQrSvg(text, size) {
    const px = size || 120;
    const N = 25;
    const grid = Array.from({ length: N }, () => Array(N).fill(null));

    function drawFinder(r0, c0) {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= N || cc < 0 || cc >= N) continue;
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          if (!inOuter) {
            grid[rr][cc] = 0;
          } else if (r === 0 || r === 6 || c === 0 || c === 6) {
            grid[rr][cc] = 1;
          } else if (r >= 2 && r <= 4 && c >= 2 && c <= 4) {
            grid[rr][cc] = 1;
          } else {
            grid[rr][cc] = 0;
          }
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, N - 7);
    drawFinder(N - 7, 0);

    // Alignment pattern near bottom-right
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const rr = N - 7 + r;
        const cc = N - 7 + c;
        if (Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0)) {
          grid[rr][cc] = 1;
        } else {
          grid[rr][cc] = 0;
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < N - 8; i++) {
      if (grid[6][i] === null) grid[6][i] = i % 2 === 0 ? 1 : 0;
      if (grid[i][6] === null) grid[i][6] = i % 2 === 0 ? 1 : 0;
    }

    // Seeded deterministic PRNG from input text
    let seed = hashString(String(text || 'SLAWI-RUN'));
    function nextBit() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return (seed >>> 29) & 1;
    }

    let rects = '';
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const val = grid[r][c] === null ? nextBit() : grid[r][c];
        if (val) {
          rects += `<rect x="${c + 2}" y="${r + 2}" width="1" height="1" rx="0.1"/>`;
        }
      }
    }

    const total = N + 4;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${px}" height="${px}" role="img" aria-label="QR Code ${escapeHtml(text)}" style="width:100%;height:100%;display:block;background:#fff;border-radius:6px"><rect width="${total}" height="${total}" fill="#fff"/><g fill="#0f172a">${rects}</g></svg>`;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function csvCell(v) {
    const s = String(v ?? '').replace(/"/g, '""');
    return `"${s}"`;
  }

  function showToast(message, type) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    const kind = type || 'success';
    const icon = kind === 'error' ? '✕' : kind === 'warning' ? '⚠' : kind === 'info' ? 'ℹ' : '✓';
    el.className = `toast toast-${kind}`;
    el.innerHTML = `<span style="font-weight:800">${icon}</span><span>${escapeHtml(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add('leaving');
      setTimeout(() => el.remove(), 220);
    }, 3400);
  }

  function copyToClipboard(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`${label || 'Teks'} disalin: ${text}`, 'success'),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`${label || 'Teks'} disalin: ${text}`, 'success');
    } catch (_) {
      showToast('Gagal menyalin teks', 'error');
    }
    ta.remove();
  }

  function statusBadge(status) {
    const s = String(status || '').toLowerCase();
    if (s === 'paid') return `<span class="badge badge-green">Lunas</span>`;
    if (s === 'pending') return `<span class="badge badge-yellow">Menunggu</span>`;
    if (s === 'expired') return `<span class="badge badge-red">Kadaluarsa</span>`;
    if (s === 'failed') return `<span class="badge badge-red">Gagal</span>`;
    if (s === 'cancelled') return `<span class="badge badge-gray">Dibatalkan</span>`;
    return `<span class="badge badge-gray">${escapeHtml(status)}</span>`;
  }

  function isEarlyBirdActive(event) {
    if (!event || !event.early_bird_until) return false;
    return new Date(event.early_bird_until).getTime() > Date.now();
  }

  function getSlotPercent(event) {
    if (!event || !event.slots) return 100;
    return Math.round((event.registered / event.slots) * 100);
  }

  function getMinPrice(event) {
    if (!event || !event.categories || event.categories.length === 0) return 0;
    const eb = isEarlyBirdActive(event);
    return Math.min(
      ...event.categories.map((c) => (eb && c.early_bird_price ? c.early_bird_price : c.normal_price))
    );
  }

  window.SlawiRunDemo.Utils = {
    SHIRT_SIZES,
    escapeHtml,
    formatRupiah,
    formatNumber,
    formatDateID,
    formatDateTimeID,
    formatShortTimeID,
    slugify,
    generateInvoice,
    generateToken,
    generateQrSvg,
    downloadFile,
    csvCell,
    showToast,
    copyToClipboard,
    statusBadge,
    isEarlyBirdActive,
    getSlotPercent,
    getMinPrice,
  };
})();
