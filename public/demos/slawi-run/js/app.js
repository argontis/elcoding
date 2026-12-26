/* ==========================================================
   Slawi Run Demo — App Bootstrap & Shared Modals
   ========================================================== */
(function () {
  window.SlawiRunDemo = window.SlawiRunDemo || {};
  const U = window.SlawiRunDemo.Utils;
  const S = window.SlawiRunDemo.Store;
  const Router = window.SlawiRunDemo.Router;

  function openGenericModal(title, bodyHtml, footerHtml) {
    const dlg = document.getElementById('modal-generic');
    if (!dlg) return;
    document.getElementById('genericModalTitle').textContent = title || '';
    document.getElementById('genericModalBody').innerHTML = bodyHtml || '';
    document.getElementById('genericModalFooter').innerHTML = footerHtml || '';
    dlg.querySelectorAll('[data-close-modal]').forEach((b) => {
      b.addEventListener('click', () => dlg.close());
    });
    if (typeof dlg.showModal === 'function' && !dlg.open) dlg.showModal();
  }

  function closeGenericModal() {
    const dlg = document.getElementById('modal-generic');
    if (dlg && dlg.open) dlg.close();
  }

  function openNotificationModal() {
    const dlg = document.getElementById('modal-notifications');
    const content = document.getElementById('notificationModalBody');
    if (!dlg || !content) return;

    function renderItems() {
      const items = S.getSavedNotificationItems();
      if (items.length === 0) {
        content.innerHTML = `<p class="text-sm text-muted text-center" style="padding:1.5rem 0">Belum ada pendaftaran tersimpan di browser ini.</p>`;
        return;
      }
      content.innerHTML = items.map((reg) => {
        const target = reg.payment_status === 'paid'
          ? `#/checkout/success/${reg.invoice_number}`
          : `#/checkout/pending/${reg.invoice_number}`;
        return `
          <div class="card card-pad-sm mb-3" style="background:var(--slate-50)">
            <div class="flex items-center justify-between gap-2 mb-2">
              <div>
                <p class="text-xs font-bold text-subtle">INVOICE</p>
                <p class="font-mono font-bold text-sm">${U.escapeHtml(reg.invoice_number)}</p>
                <p class="text-xs text-muted">${U.escapeHtml(reg.nama_peserta)}</p>
              </div>
              <div class="flex flex-col items-end gap-2">
                ${U.statusBadge(reg.payment_status)}
                <button type="button" class="btn btn-danger-soft btn-sm" data-rm-inv="${U.escapeHtml(reg.invoice_number)}" title="Hapus dari daftar">Hapus</button>
              </div>
            </div>
            <a href="${target}" class="btn btn-primary btn-sm" data-nav-from-notif>
              ${reg.payment_status === 'paid' ? 'Lihat E-Ticket' : 'Lihat Status Pembayaran'}
            </a>
          </div>
        `;
      }).join('');

      content.querySelectorAll('[data-nav-from-notif]').forEach((a) => {
        a.addEventListener('click', () => dlg.close());
      });
      content.querySelectorAll('[data-rm-inv]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (confirm(`Hapus akses invoice ${btn.dataset.rmInv} dari notifikasi tersimpan?`)) {
            S.removeSavedInvoice(btn.dataset.rmInv);
            renderItems();
            syncNavBadge();
          }
        });
      });
    }

    renderItems();
    if (typeof dlg.showModal === 'function' && !dlg.open) dlg.showModal();
  }

  function syncNavBadge() {
    const badge = document.getElementById('navBellBadge');
    const count = S.getSavedNotificationItems().length;
    if (badge) {
      if (count > 0) {
        badge.textContent = String(count);
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }
    const verifyBadge = document.getElementById('sidebarVerifyBadge');
    if (verifyBadge) {
      verifyBadge.textContent = String(S.getPendingVerificationCount());
    }
  }

  function bindDialogBackdropDismiss(dialog) {
    if (!dialog) return;
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.querySelectorAll('[data-close-modal]').forEach((b) => {
      b.addEventListener('click', () => dialog.close());
    });
  }

  function init() {
    bindDialogBackdropDismiss(document.getElementById('modal-generic'));
    bindDialogBackdropDismiss(document.getElementById('modal-notifications'));
    bindDialogBackdropDismiss(document.getElementById('modal-screen-map'));

    document.getElementById('btnClearAllNotif')?.addEventListener('click', () => {
      if (confirm('Hapus semua akses pendaftaran yang tersimpan di lonceng notifikasi?')) {
        S.clearSavedInvoices();
        syncNavBadge();
        document.getElementById('modal-notifications')?.close();
        U.showToast('Semua notifikasi tersimpan dihapus.', 'info');
      }
    });

    S.subscribe(syncNavBadge);
    Router.start();
  }

  window.SlawiRunDemo.App = {
    openGenericModal,
    closeGenericModal,
    openNotificationModal,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
