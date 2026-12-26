/* ==========================================================================
   Marhaba Karpet Demo — Pricing Calculator & Shared Calculator Controller
   Exact JS port of app/Services/PricingCalculatorService.php
   ========================================================================== */
(function (root) {
    'use strict';

    var MD = (root.MarhabaDemo = root.MarhabaDemo || {});

    MD.generateInvoiceNumber = function (prefix) {
        var p = prefix || 'MK';
        var now = new Date();
        var yyyy = now.getFullYear();
        var mm = String(now.getMonth() + 1).padStart(2, '0');
        var dd = String(now.getDate()).padStart(2, '0');
        var base = p + '-' + yyyy + mm + dd + '-';

        var maxTail = 0;
        var orders = MD.loadData().orders || [];
        orders.forEach(function (o) {
            if (o.invoice_number && o.invoice_number.indexOf(base) === 0) {
                var tail = parseInt(o.invoice_number.slice(base.length), 10);
                if (!isNaN(tail) && tail > maxTail) maxTail = tail;
            }
        });
        return base + String(maxTail + 1).padStart(3, '0');
    };

    MD.calculateItem = function (params) {
        var product = params.product;
        var addonsList = params.addons || MD.getAddons();
        var buyerType = params.buyerType === 'reseller' ? 'reseller' : 'retail';
        var sizeMode = params.sizeMode === 'custom' ? 'custom' : 'standard';
        var standardIndex = Number(params.standardIndex) || 0;
        var customWidth = Number(params.customWidth);
        var customLength = Number(params.customLength);
        var qty = Math.max(1, Math.min(500, Math.round(Number(params.qty) || 1)));
        var selectedAddonIds = (params.addonIds || []).map(Number);

        var unitPrice = buyerType === 'reseller' ? (Number(product.price_reseller) || 0) : (Number(product.price_retail) || 0);
        var sizes = Array.isArray(product.standard_sizes_json) ? product.standard_sizes_json : [];
        var calcMode = MD.getCalcMode(product);
        var unitLabel = MD.getUnitLabel(product);
        var stepM = MD.getUnitStepMeters(product);

        var widthM = null;
        var lengthM = null;
        var areaSqm = null;
        var perimeterM = 0;
        var dimensionLabel = 'Standar';
        var totalCutText = '';
        var baseSubtotal = 0;

        if (calcMode === 'fixed') {
            sizeMode = 'standard';
            var chosenF = sizes[standardIndex] || sizes[0] || null;
            var baseLabel = chosenF && chosenF.label ? String(chosenF.label) : ('Standar (1 ' + unitLabel + ')');
            widthM = chosenF && chosenF.width_m != null ? Number(chosenF.width_m) : null;
            lengthM = chosenF && chosenF.length_m != null ? Number(chosenF.length_m) : null;

            if (stepM !== null) {
                var totalCutM = Math.round(stepM * qty * 100) / 100;
                var totalCutCm = Math.round(totalCutM * 100);
                lengthM = totalCutM;
                totalCutText = String(totalCutM).replace('.', ',') + ' m (' + totalCutCm + ' cm)';
                dimensionLabel = baseLabel + ' • Total ' + totalCutText;
            } else {
                dimensionLabel = baseLabel;
            }

            areaSqm = widthM && lengthM ? Math.round(widthM * lengthM * 100) / 100 : null;
            perimeterM = widthM && lengthM ? 2 * (widthM + lengthM) : 0;
            baseSubtotal = Math.round(unitPrice * qty);
        } else if (calcMode === 'length') {
            if (sizeMode === 'custom') {
                widthM = Math.max(0.05, Math.min(50, isFinite(customWidth) && customWidth > 0 ? customWidth : 1.2));
                lengthM = Math.max(0.05, Math.min(200, isFinite(customLength) && customLength > 0 ? customLength : 6.0));
                areaSqm = Math.round(widthM * lengthM * 100) / 100;
                perimeterM = 2 * (widthM + lengthM);
                var lCm = Math.round(lengthM * 100);
                var lenDesc = lengthM < 1.0
                    ? (lCm + ' cm / ' + MD.formatArea(lengthM) + ' m lari')
                    : (MD.formatArea(lengthM) + ' m lari');
                dimensionLabel = 'Custom ' + String(widthM).replace('.', ',') + ' × ' + String(lengthM).replace('.', ',') + ' m (' + lenDesc + ')';
            } else {
                var chosenL = sizes[standardIndex] || sizes[0] || { label: 'Roll 1,2 × 6 m (6 m lari)', width_m: 1.2, length_m: 6.0 };
                widthM = Number(chosenL.width_m || 1.2);
                lengthM = Number(chosenL.length_m || 6.0);
                areaSqm = Math.round(widthM * lengthM * 100) / 100;
                perimeterM = 2 * (widthM + lengthM);
                dimensionLabel = chosenL.label || (widthM + ' × ' + lengthM + ' m (' + lengthM + ' m lari)');
            }
            baseSubtotal = Math.round(lengthM * unitPrice * qty);
        } else {
            if (sizeMode === 'custom') {
                widthM = Math.max(0.05, Math.min(50, isFinite(customWidth) && customWidth > 0 ? customWidth : 1.2));
                lengthM = Math.max(0.05, Math.min(200, isFinite(customLength) && customLength > 0 ? customLength : 6.0));
                var exactArea = Math.round(widthM * lengthM * 10000) / 10000;
                areaSqm = Math.round(exactArea * 100) / 100;
                perimeterM = 2 * (widthM + lengthM);
                dimensionLabel = 'Custom ' + String(widthM).replace('.', ',') + ' × ' + String(lengthM).replace('.', ',') + ' m (' + MD.formatArea(exactArea) + ' m²)';
                baseSubtotal = Math.round(exactArea * unitPrice * qty);
            } else {
                var chosenA = sizes[standardIndex] || sizes[0] || { label: '1,2 × 6 m (7,2 m²)', width_m: 1.2, length_m: 6.0 };
                widthM = Number(chosenA.width_m || 1.2);
                lengthM = Number(chosenA.length_m || 6.0);
                areaSqm = Math.round(widthM * lengthM * 100) / 100;
                perimeterM = 2 * (widthM + lengthM);
                dimensionLabel = chosenA.label || (widthM + ' × ' + lengthM + ' m');
                baseSubtotal = Math.round(areaSqm * unitPrice * qty);
            }
        }

        var addonsBreakdown = [];
        var addonsTotal = 0;
        addonsList.forEach(function (addon) {
            if (selectedAddonIds.indexOf(Number(addon.id)) === -1) return;
            var amount = 0;
            if (!addon.is_free_promo && Number(addon.rate) > 0) {
                if (addon.pricing_type === 'perimeter') {
                    amount = Math.round(perimeterM * Number(addon.rate) * qty);
                } else if (addon.pricing_type === 'area') {
                    amount = Math.round((areaSqm || 1.0) * Number(addon.rate) * qty);
                } else {
                    amount = Math.round(Number(addon.rate));
                }
            }
            addonsTotal += amount;
            addonsBreakdown.push({
                id: addon.id,
                name: addon.name,
                rate_label: addon.rate_label,
                is_free_promo: Boolean(addon.is_free_promo),
                amount: amount
            });
        });

        return {
            buyer_type: buyerType,
            size_mode: sizeMode,
            dimension_label: dimensionLabel,
            width_m: widthM,
            length_m: lengthM,
            area_sqm: areaSqm,
            qty: qty,
            unit_price: unitPrice,
            base_subtotal: baseSubtotal,
            addons_json: addonsBreakdown,
            addons_amount: addonsTotal,
            shipping_cost: 0,
            line_total: baseSubtotal + addonsTotal,
            total_cut_text: totalCutText
        };
    };

    MD.createStorefrontOrder = function (payload) {
        var data = MD.loadData();
        var product = MD.getProductById(payload.product_id);
        if (!product) return { ok: false, message: 'Produk tidak ditemukan.' };
        if (!MD.hasPrice(product)) return { ok: false, message: 'Produk ini belum memiliki harga. Silakan tanya via WhatsApp.' };

        var calc = MD.calculateItem({
            product: product,
            addons: MD.getAddons(),
            buyerType: payload.buyer_type,
            sizeMode: payload.size_mode,
            standardIndex: payload.standard_index,
            customWidth: payload.custom_width,
            customLength: payload.custom_length,
            qty: payload.qty,
            addonIds: payload.addon_ids || []
        });

        var invoice = MD.generateInvoiceNumber('MK');
        var customerName = String(payload.customer_name || '').trim() || 'Pelanggan Website';
        var newOrder = {
            id: data.nextIds.order++,
            invoice_number: invoice,
            order_source: 'storefront',
            buyer_type: calc.buyer_type,
            customer_name: customerName,
            customer_phone: String(payload.customer_phone || '').trim(),
            customer_city: String(payload.customer_city || '').trim() || 'Seluruh Indonesia',
            customer_address: '',
            subtotal: calc.base_subtotal,
            addons_total: calc.addons_amount,
            discount_amount: 0,
            shipping_cost: 0,
            total_amount: calc.line_total,
            dp_amount: 0,
            status: 'Baru',
            payment_status: 'Belum Bayar',
            notes: 'Pesanan dibuat dari Kalkulator Harga Fix (Demo). Free Ongkir Seluruh Indonesia.',
            issued_at: new Date().toISOString(),
            items: [
                {
                    product_id: product.id,
                    item_name: product.name,
                    size_mode: calc.size_mode,
                    dimension_label: calc.dimension_label,
                    width_m: calc.width_m,
                    length_m: calc.length_m,
                    area_sqm: calc.area_sqm,
                    qty: calc.qty,
                    unit_price: calc.unit_price,
                    addons_json: calc.addons_json,
                    addons_amount: calc.addons_amount,
                    line_total: calc.line_total
                }
            ]
        };

        data.orders.unshift(newOrder);
        MD.saveData(data);
        return {
            ok: true,
            order: newOrder,
            nota_url: MD.pageUrl('nota.html?invoice=' + encodeURIComponent(invoice)),
            whatsapp_url: MD.buildOrderWaUrl(newOrder)
        };
    };

    // ------------------------------------------------------------------------
    // Reusable UI Binder (Shared by storefront modal & product detail page)
    // ------------------------------------------------------------------------
    MD.bindCalculator = function (opts) {
        var form = document.getElementById('calc-form');
        if (!form) return null;

        var modal = document.getElementById('calc-modal');
        var notaModal = document.getElementById('nota-preview-modal');
        var addons = MD.getAddons();
        var getProductsFn = opts && opts.getProducts ? opts.getProducts : MD.getProducts;
        var getInitialBuyer = opts && opts.getBuyerType ? opts.getBuyerType : function () { return 'retail'; };

        var state = {
            product: null,
            buyerType: 'retail',
            sizeMode: 'standard',
            standardIndex: 0,
            customWidth: 2.0,
            customLength: 3.0,
            qty: 1,
            selectedAddons: {}
        };

        addons.forEach(function (a) {
            if (a.is_free_promo) state.selectedAddons[Number(a.id)] = true;
        });

        function renderAddonCheckboxes() {
            var wrap = document.getElementById('calc-addons-list');
            if (!wrap) return;
            wrap.innerHTML = addons.map(function (addon) {
                var checked = Boolean(state.selectedAddons[Number(addon.id)]);
                return (
                    '<label class="flex items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs cursor-pointer hover:bg-slate-50">' +
                        '<span class="flex items-center gap-2 font-medium text-slate-800">' +
                            '<input type="checkbox" data-calc-addon value="' + addon.id + '" ' + (checked ? 'checked' : '') + ' class="h-4 w-4 rounded accent-[#0A24B8]" />' +
                            '<span>' + MD.escapeHtml(addon.name) + '</span>' +
                        '</span>' +
                        '<span class="shrink-0 font-bold ' + (addon.is_free_promo ? 'text-emerald-700' : 'text-slate-700') + '">' + MD.escapeHtml(addon.rate_label) + '</span>' +
                    '</label>'
                );
            }).join('');
        }

        function updateUI() {
            var p = state.product;
            if (!p) return;

            var calcMode = MD.getCalcMode(p);
            var isFixed = calcMode === 'fixed';
            var isLength = calcMode === 'length';
            var unitLabel = MD.getUnitLabel(p);
            var sizes = Array.isArray(p.standard_sizes_json) ? p.standard_sizes_json : [];

            var modeWrap = document.getElementById('calc-size-mode-wrap');
            var stdWrap = document.getElementById('calc-standard-wrap');
            var customWrap = document.getElementById('calc-custom-wrap');
            var stdPillsWrap = document.getElementById('calc-standard-pills');

            if (modeWrap) modeWrap.classList.toggle('hidden', isFixed);
            if (stdWrap) stdWrap.classList.toggle('hidden', (!isFixed && state.sizeMode !== 'standard') || (isFixed && sizes.length === 0));
            if (customWrap) customWrap.classList.toggle('hidden', isFixed || state.sizeMode !== 'custom');

            form.querySelectorAll('[data-calc-buyer]').forEach(function (btn) {
                var active = btn.getAttribute('data-calc-buyer') === state.buyerType;
                btn.classList.toggle('bg-[#050A24]', active);
                btn.classList.toggle('text-white', active);
                btn.classList.toggle('border-[#050A24]', active);
                btn.classList.toggle('bg-white', !active);
                btn.classList.toggle('text-slate-700', !active);
                btn.classList.toggle('border-slate-200', !active);
            });

            form.querySelectorAll('[data-calc-size-mode]').forEach(function (btn) {
                var mv = btn.getAttribute('data-calc-size-mode');
                var active = mv === state.sizeMode;
                if (mv === 'custom') btn.textContent = isLength ? 'Ukuran Custom (m lari)' : 'Ukuran Custom (m²)';
                btn.classList.toggle('bg-[#050A24]', active);
                btn.classList.toggle('text-white', active);
                btn.classList.toggle('border-[#050A24]', active);
                btn.classList.toggle('bg-white', !active);
                btn.classList.toggle('text-slate-700', !active);
                btn.classList.toggle('border-slate-200', !active);
            });

            if (stdPillsWrap) {
                stdPillsWrap.innerHTML = sizes.map(function (s, idx) {
                    var active = idx === state.standardIndex;
                    return (
                        '<button type="button" data-std-idx="' + idx + '" class="rounded-xl border px-3 py-2 text-left text-xs font-semibold transition cursor-pointer ' +
                        (active ? 'border-[#0000FE] bg-[#F0F4FF] text-[#050A24]' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300') + '">' +
                        MD.escapeHtml(s.label) + '</button>'
                    );
                }).join('');
            }

            var addonIds = Object.keys(state.selectedAddons).filter(function (k) { return state.selectedAddons[k]; }).map(Number);
            var res = MD.calculateItem({
                product: p,
                addons: addons,
                buyerType: state.buyerType,
                sizeMode: state.sizeMode,
                standardIndex: state.standardIndex,
                customWidth: state.customWidth,
                customLength: state.customLength,
                qty: state.qty,
                addonIds: addonIds
            });

            function setEl(id, txt) {
                var el = document.getElementById(id);
                if (el) el.textContent = txt;
            }

            setEl('calc-unit-price-readout', MD.formatRupiah(res.unit_price) + ' / ' + unitLabel);
            setEl(
                'calc-custom-area-readout',
                isLength
                    ? ('Ukuran: ' + Math.round((res.width_m || 0) * 100) + ' × ' + Math.round((res.length_m || 0) * 100) + ' cm • Panjang: ' + MD.formatArea(res.length_m) + ' m lari')
                    : ('Ukuran: ' + Math.round((res.width_m || 0) * 100) + ' × ' + Math.round((res.length_m || 0) * 100) + ' cm • Luas terhitung: ' + MD.formatArea(res.area_sqm) + ' m²')
            );
            setEl('calc-qty-label', isFixed ? ('Jumlah (' + unitLabel + ')') : 'Jumlah (Roll / Pcs)');
            setEl('calc-summary-dim', res.total_cut_text ? (res.dimension_label + ' × ' + state.qty) : (res.dimension_label + ' × ' + state.qty));
            setEl('calc-summary-base', MD.formatRupiah(res.base_subtotal));
            setEl('calc-summary-addons', MD.formatRupiah(res.addons_amount));
            setEl('calc-summary-total', MD.formatRupiah(res.line_total));
            if (MD.animateTotalPulse) MD.animateTotalPulse(document.getElementById('calc-summary-total'));
        }

        function open(productId) {
            var p = getProductsFn().find(function (item) { return Number(item.id) === Number(productId); });
            if (!p || !MD.hasPrice(p)) return;

            state.product = p;
            state.buyerType = getInitialBuyer();
            state.sizeMode = 'standard';
            state.standardIndex = 0;
            state.qty = 1;
            if (MD.getCalcMode(p) === 'length') {
                state.customWidth = 1.2;
                state.customLength = 6.0;
            } else {
                state.customWidth = 2.0;
                state.customLength = 3.0;
            }

            var cw = document.getElementById('calc-custom-width');
            var cl = document.getElementById('calc-custom-length');
            if (cw) cw.value = String(state.customWidth);
            if (cl) cl.value = String(state.customLength);

            var imgEl = document.getElementById('calc-product-img');
            if (imgEl) {
                imgEl.src = MD.assetUrl(p.image_path);
                imgEl.alt = p.name;
            }
            var nameEl = document.getElementById('calc-product-name');
            if (nameEl) nameEl.textContent = p.name;
            var badgeEl = document.getElementById('calc-product-badge');
            if (badgeEl) badgeEl.textContent = p.badge || p.category_name || 'Marhaba Karpet';
            var specEl = document.getElementById('calc-product-specs');
            if (specEl) specEl.textContent = p.thickness + ' • ' + p.material + ' • ' + p.origin;
            var idEl = document.getElementById('calc-product-id');
            if (idEl) idEl.value = String(p.id);
            var qEl = document.getElementById('calc-qty');
            if (qEl) qEl.value = '1';

            renderAddonCheckboxes();
            updateUI();

            if (modal) {
                modal.classList.remove('hidden');
                document.body.classList.add('overflow-hidden');
                if (MD.animateModalOpen) MD.animateModalOpen(modal);
            }
        }

        function closeModal() {
            if (modal) {
                modal.classList.add('hidden');
                document.body.classList.remove('overflow-hidden');
            }
        }

        renderAddonCheckboxes();

        document.addEventListener('click', function (e) {
            var openBtn = e.target.closest('[data-open-calc]');
            if (openBtn) {
                open(openBtn.getAttribute('data-open-calc'));
                return;
            }
            var stdBtn = e.target.closest('[data-std-idx]');
            if (stdBtn) {
                state.standardIndex = Number(stdBtn.getAttribute('data-std-idx')) || 0;
                updateUI();
                return;
            }
            var buyerBtn = e.target.closest('[data-calc-buyer]');
            if (buyerBtn) {
                state.buyerType = buyerBtn.getAttribute('data-calc-buyer') === 'reseller' ? 'reseller' : 'retail';
                updateUI();
                return;
            }
            var modeBtn = e.target.closest('[data-calc-size-mode]');
            if (modeBtn) {
                state.sizeMode = modeBtn.getAttribute('data-calc-size-mode') === 'custom' ? 'custom' : 'standard';
                updateUI();
                return;
            }
            var presetBtn = e.target.closest('[data-custom-length-preset]');
            if (presetBtn) {
                var val = Number(presetBtn.getAttribute('data-custom-length-preset')) || 0.5;
                state.customLength = val;
                var clInput = document.getElementById('calc-custom-length');
                if (clInput) clInput.value = String(val);
                updateUI();
            }
        });

        form.addEventListener('change', function (e) {
            if (e.target.matches('[data-calc-addon]')) {
                var id = Number(e.target.value);
                state.selectedAddons[id] = e.target.checked;
                updateUI();
            }
        });

        var closeBtn = document.getElementById('close-calc-modal');
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (modal) {
            modal.addEventListener('click', function (e) {
                if (e.target === modal) closeModal();
            });
        }

        var cwInput = document.getElementById('calc-custom-width');
        if (cwInput) cwInput.addEventListener('input', function (e) {
            var v = parseFloat(e.target.value);
            if (!isNaN(v) && v > 0) { state.customWidth = Math.max(0.05, v); updateUI(); }
        });
        var clInput = document.getElementById('calc-custom-length');
        if (clInput) clInput.addEventListener('input', function (e) {
            var v = parseFloat(e.target.value);
            if (!isNaN(v) && v > 0) { state.customLength = Math.max(0.05, v); updateUI(); }
        });
        var qtyInput = document.getElementById('calc-qty');
        if (qtyInput) qtyInput.addEventListener('input', function (e) {
            state.qty = Math.max(1, Number(e.target.value) || 1);
            updateUI();
        });
        var qtyMinus = document.getElementById('calc-qty-minus');
        if (qtyMinus) qtyMinus.addEventListener('click', function () {
            state.qty = Math.max(1, state.qty - 1);
            if (qtyInput) qtyInput.value = String(state.qty);
            updateUI();
        });
        var qtyPlus = document.getElementById('calc-qty-plus');
        if (qtyPlus) qtyPlus.addEventListener('click', function () {
            state.qty = Math.min(500, state.qty + 1);
            if (qtyInput) qtyInput.value = String(state.qty);
            updateUI();
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!state.product) return;

            var addonIds = Object.keys(state.selectedAddons).filter(function (k) { return state.selectedAddons[k]; }).map(Number);
            var res = MD.createStorefrontOrder({
                product_id: state.product.id,
                buyer_type: state.buyerType,
                size_mode: MD.getCalcMode(state.product) === 'fixed' ? 'standard' : state.sizeMode,
                standard_index: state.standardIndex,
                custom_width: state.customWidth,
                custom_length: state.customLength,
                qty: state.qty,
                addon_ids: addonIds,
                customer_name: (document.getElementById('calc-buyer-name') || {}).value || '',
                customer_phone: (document.getElementById('calc-buyer-phone') || {}).value || '',
                customer_city: (document.getElementById('calc-buyer-city') || {}).value || ''
            });

            if (!res.ok) {
                MD.toast(res.message || 'Gagal membuat nota.', 'error');
                return;
            }

            if (modal) modal.classList.add('hidden');
            MD.toast('Nota ' + res.order.invoice_number + ' disimpan ke Demo!', 'success');

            if (notaModal) {
                var o = res.order;
                var item = o.items[0] || {};
                var setT = function (id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; };
                setT('nota-modal-invoice', o.invoice_number);
                setT('nota-modal-date', MD.formatDateWib(o.issued_at));
                setT('nota-modal-customer', o.customer_name);
                setT('nota-modal-city', o.customer_city || '-');
                setT('nota-modal-item', item.item_name || '');
                setT('nota-modal-dim', (item.dimension_label || '') + ' × ' + (item.qty || 1));
                setT('nota-modal-total', MD.formatRupiah(o.total_amount));
                var waEl = document.getElementById('nota-modal-wa-link');
                if (waEl) waEl.href = res.whatsapp_url;
                var fullEl = document.getElementById('nota-modal-full-link');
                if (fullEl) fullEl.href = res.nota_url;
                notaModal.classList.remove('hidden');
                document.body.classList.add('overflow-hidden');
                if (MD.animateModalOpen) MD.animateModalOpen(notaModal);
            } else {
                root.location.href = res.nota_url;
            }
        });

        var closeNota = document.getElementById('close-nota-preview-modal');
        if (closeNota && notaModal) {
            closeNota.addEventListener('click', function () {
                notaModal.classList.add('hidden');
                document.body.classList.remove('overflow-hidden');
            });
            notaModal.addEventListener('click', function (e) {
                if (e.target === notaModal) {
                    notaModal.classList.add('hidden');
                    document.body.classList.remove('overflow-hidden');
                }
            });
        }

        return { open: open, updateUI: updateUI, closeModal: closeModal };
    };
})(window);
