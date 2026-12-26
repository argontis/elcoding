(function () {
  window.PreviewApp = window.PreviewApp || {};

  var STORAGE_KEY = '1langkah_preview_v1';
  var cache = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRupiah(num) {
    var n = Math.round(Number(num) || 0);
    return 'Rp' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function formatNumber(num) {
    var n = Math.round(Number(num) || 0);
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function getNowLabel() {
    var d = new Date();
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    return 'Hari ini, ' + hh + ':' + mm;
  }

  function load() {
    if (cache) return cache;
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.__version === 1) {
          cache = parsed;
          return cache;
        }
      }
    } catch (err) {
      // ignore storage errors on restricted file:// origins
    }
    cache = clone(window.PreviewApp.getSeedData());
    cache.__version = 1;
    save();
    return cache;
  }

  function save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    } catch (err) {
      // ignore quota or privacy mode errors
    }
  }

  function getState() {
    return load();
  }

  function updateState(mutator) {
    var state = load();
    mutator(state);
    save();
    return state;
  }

  function resetState() {
    cache = clone(window.PreviewApp.getSeedData());
    cache.__version = 1;
    save();
    return cache;
  }

  function addAudit(actor, action, target) {
    updateState(function (s) {
      s.auditLogs.unshift({
        id: 'LOG-' + Date.now(),
        time: getNowLabel(),
        actor: actor,
        action: action,
        target: target
      });
      if (s.auditLogs.length > 40) {
        s.auditLogs.length = 40;
      }
    });
  }

  function toast(message, type) {
    var root = document.getElementById('preview-toast-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'preview-toast-root';
      document.body.appendChild(root);
    }
    var el = document.createElement('div');
    el.className = 'preview-toast ' + (type || 'info');
    el.setAttribute('role', 'status');
    el.textContent = message;
    root.appendChild(el);
    window.setTimeout(function () {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 260);
    }, 3200);
  }

  function downloadCsv(filename, rows) {
    var csv = rows.map(function (row) {
      return row.map(function (cell) {
        var str = cell === null || cell === undefined ? '' : String(cell);
        return '"' + str.replace(/"/g, '""') + '"';
      }).join(',');
    }).join('\r\n');

    var blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function openModal(title, bodyHtml, footHtml, wide) {
    var existing = document.getElementById('preview-modal');
    if (existing) existing.remove();
    var dialog = document.createElement('dialog');
    dialog.id = 'preview-modal';
    dialog.className = 'preview-dialog' + (wide ? ' wide' : '');
    dialog.innerHTML =
      '<div class="dialog-head">' +
        '<h3 style="font-size:16px;font-weight:800;letter-spacing:-0.02em;">' + escapeHtml(title) + '</h3>' +
        '<button type="button" class="icon-btn" data-close-modal aria-label="Tutup">' +
          window.PreviewApp.icon('x', '', 18) +
        '</button>' +
      '</div>' +
      '<div class="dialog-body">' + bodyHtml + '</div>' +
      (footHtml ? '<div class="dialog-foot">' + footHtml + '</div>' : '');

    document.body.appendChild(dialog);
    dialog.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () { dialog.close(); });
    });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () {
      dialog.remove();
    });
    dialog.showModal();
    return dialog;
  }

  function callout(tag, text) {
    return (
      '<div class="tour-callout">' +
        '<span class="tour-callout-badge">' + escapeHtml(tag) + '</span>' +
        '<span>' + escapeHtml(text) + '</span>' +
      '</div>'
    );
  }

  window.PreviewApp.store = {
    getState: getState,
    updateState: updateState,
    resetState: resetState,
    addAudit: addAudit,
    toast: toast,
    escapeHtml: escapeHtml,
    formatRupiah: formatRupiah,
    formatNumber: formatNumber,
    downloadCsv: downloadCsv,
    openModal: openModal,
    callout: callout,
    getNowLabel: getNowLabel
  };
})();
