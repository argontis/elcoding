/* ==========================================================================
   Marhaba Karpet Demo — LocalStorage State & Helpers
   Safe for file:// and static hosting. Zero server requests.
   ========================================================================== */
(function (root) {
    'use strict';

    var MD = (root.MarhabaDemo = root.MarhabaDemo || {});
    var STORAGE_KEY = 'marhaba_demo_v1';
    var AUTH_KEY = 'marhaba_demo_admin_auth';
    var memoryState = null;

    function clone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function readStorage(key) {
        try {
            if (root.localStorage) return root.localStorage.getItem(key);
        } catch (e) { /* restricted mode */ }
        return null;
    }

    function writeStorage(key, val) {
        try {
            if (root.localStorage) {
                root.localStorage.setItem(key, val);
                return true;
            }
        } catch (e) { /* quota or restricted mode */ }
        return false;
    }

    function removeStorage(key) {
        try {
            if (root.localStorage) root.localStorage.removeItem(key);
        } catch (e) { /* restricted mode */ }
    }

    // ------------------------------------------------------------------------
    // Path helpers (works on root preview/ and preview/admin/)
    // ------------------------------------------------------------------------
    MD.getBase = function () {
        if (typeof document !== 'undefined' && document.documentElement) {
            return document.documentElement.getAttribute('data-base') || '';
        }
        return '';
    };

    MD.assetUrl = function (path) {
        var str = String(path || '');
        if (!str) return MD.getBase() + 'images/logo.jpg';
        if (/^(data:|https?:|blob:)/i.test(str)) return str;
        return MD.getBase() + str.replace(/^\/+/, '');
    };

    MD.pageUrl = function (relPath) {
        return MD.getBase() + String(relPath || '').replace(/^\/+/, '');
    };

    // ------------------------------------------------------------------------
    // Formatting & sanitization helpers
    // ------------------------------------------------------------------------
    MD.escapeHtml = function (value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    };

    MD.formatRupiah = function (amount) {
        return 'Rp ' + Math.round(Number(amount) || 0).toLocaleString('id-ID');
    };

    MD.formatArea = function (sqm) {
        var val = Number(sqm) || 0;
        var decimals = val > 0 && val < 0.1 ? 4 : 2;
        return val.toFixed(decimals).replace('.', ',');
    };

    MD.formatDigitsId = function (digits) {
        if (!digits) return '';
        var normalized = String(digits).replace(/^0+(?=\d)/, '');
        return normalized.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    };

    MD.formatNumberId = function (val) {
        if (val === null || val === undefined || val === '') return '';
        var num = Math.max(0, Math.round(Number(val) || 0));
        return MD.formatDigitsId(String(num));
    };

    MD.parseRupiahInput = function (value) {
        if (typeof value === 'number') return isFinite(value) ? value : 0;
        var str = String(value == null ? '' : value).trim();
        if (!str) return 0;
        var withoutZeroCents = str.replace(/,0{1,2}\s*$/, '');
        var digits = withoutZeroCents.replace(/\D/g, '');
        return digits ? Number(digits) : 0;
    };

    MD.attachRupiahInput = function (input) {
        if (!input || input.getAttribute('data-rupiah-bound') === '1') return;
        input.setAttribute('data-rupiah-bound', '1');

        function setCursorByDigitCount(formatted, digitCount) {
            if (document.activeElement !== input || typeof input.setSelectionRange !== 'function') return;
            var newPos = formatted.length;
            if (digitCount <= 0) {
                newPos = 0;
            } else {
                var seen = 0;
                for (var i = 0; i < formatted.length; i++) {
                    if (/\d/.test(formatted[i])) {
                        seen++;
                        if (seen === digitCount) {
                            newPos = i + 1;
                            break;
                        }
                    }
                }
            }
            input.setSelectionRange(newPos, newPos);
        }

        function applyFormatted(raw, digitsBeforeCursor) {
            var withoutZeroCents = raw.replace(/,0{1,2}\s*$/, '');
            var digits = withoutZeroCents.replace(/\D/g, '');
            var formatted = MD.formatDigitsId(digits);
            if (input.value !== formatted) {
                input.value = formatted;
                setCursorByDigitCount(formatted, digitsBeforeCursor);
                return true;
            }
            return false;
        }

        var allowed = {
            Backspace: 1, Delete: 1, Tab: 1, Enter: 1, Escape: 1,
            ArrowLeft: 1, ArrowRight: 1, ArrowUp: 1, ArrowDown: 1, Home: 1, End: 1
        };

        input.addEventListener('keydown', function (e) {
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            var pos = input.selectionStart;
            var end = input.selectionEnd;
            var raw = input.value;
            if (e.key === 'Backspace' && pos !== null && pos === end && pos > 0 && raw[pos - 1] === '.') {
                e.preventDefault();
                var cutStart = Math.max(0, pos - 2);
                var nextRaw = raw.slice(0, cutStart) + raw.slice(pos);
                applyFormatted(nextRaw, raw.slice(0, cutStart).replace(/\D/g, '').length);
                input.dispatchEvent(new Event('input', { bubbles: true }));
                return;
            }
            if (e.key === 'Delete' && pos !== null && pos === end && raw[pos] === '.') {
                e.preventDefault();
                var nextRawDel = raw.slice(0, pos) + raw.slice(pos + 2);
                applyFormatted(nextRawDel, raw.slice(0, pos).replace(/\D/g, '').length);
                input.dispatchEvent(new Event('input', { bubbles: true }));
                return;
            }
            if (allowed[e.key]) return;
            if (e.key.length === 1 && !/^\d$/.test(e.key)) e.preventDefault();
        });

        input.addEventListener('beforeinput', function (e) {
            if (e.inputType === 'insertText' && e.data && /\D/.test(e.data)) e.preventDefault();
        });

        if (input.value && /^\s*(?:(?:rp\.?|idr)\s*)?\d[\d.,\s]*$/i.test(input.value)) {
            var d = input.value.replace(/,0{1,2}\s*$/, '').replace(/\D/g, '');
            if (d) input.value = MD.formatDigitsId(d);
        }

        input.addEventListener('input', function () {
            var raw = input.value;
            var cursorPos = input.selectionStart == null ? raw.length : input.selectionStart;
            var before = raw.slice(0, cursorPos).replace(/,0{1,2}\s*$/, '');
            applyFormatted(raw, before.replace(/\D/g, '').length);
        });
    };

    MD.initRupiahInputs = function () {
        if (typeof document === 'undefined') return;
        document.querySelectorAll('[data-rupiah-input]').forEach(function (el) {
            MD.attachRupiahInput(el);
        });
    };

    MD.slugify = function (str) {
        return String(str || '')
            .toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '') || 'produk';
    };

    MD.MONTHS_ID = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    MD.MONTHS_SHORT_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

    MD.formatDateShort = function (iso) {
        if (!iso) return '-';
        var d = new Date(iso);
        if (isNaN(d.getTime())) return '-';
        var dd = String(d.getDate()).padStart(2, '0');
        return dd + ' ' + MD.MONTHS_SHORT_ID[d.getMonth()] + ' ' + d.getFullYear();
    };

    MD.formatDateWib = function (iso) {
        if (!iso) return '-';
        var d = new Date(iso);
        if (isNaN(d.getTime())) return '-';
        var dd = String(d.getDate()).padStart(2, '0');
        var hh = String(d.getHours()).padStart(2, '0');
        var mi = String(d.getMinutes()).padStart(2, '0');
        return dd + ' ' + MD.MONTHS_SHORT_ID[d.getMonth()] + ' ' + d.getFullYear() + ', ' + hh + ':' + mi + ' WIB';
    };

    MD.formatDateCompact = function (iso) {
        if (!iso) return '-';
        var d = new Date(iso);
        if (isNaN(d.getTime())) return '-';
        var dd = String(d.getDate()).padStart(2, '0');
        var mm = String(d.getMonth() + 1).padStart(2, '0');
        var hh = String(d.getHours()).padStart(2, '0');
        var mi = String(d.getMinutes()).padStart(2, '0');
        return dd + '/' + mm + '/' + d.getFullYear() + ' ' + hh + ':' + mi + ' WIB';
    };

    MD.indonesianMonthYear = function () {
        var now = new Date();
        return MD.MONTHS_ID[now.getMonth()] + ' ' + now.getFullYear();
    };

    MD.getUnitMeta = function (unitType) {
        return MD.UNIT_TYPES[unitType] || MD.UNIT_TYPES.sqm;
    };

    MD.getUnitLabel = function (product) {
        return MD.getUnitMeta(product && product.unit_type).label;
    };

    MD.getCalcMode = function (product) {
        return MD.getUnitMeta(product && product.unit_type).calc_mode;
    };

    MD.getUnitStepMeters = function (product) {
        var meta = MD.getUnitMeta(product && product.unit_type);
        return typeof meta.unit_step_m === 'number' ? meta.unit_step_m : null;
    };

    MD.hasPrice = function (product) {
        if (!product) return false;
        return (Number(product.price_retail) || 0) > 0 || (Number(product.price_reseller) || 0) > 0;
    };

    MD.sanitizeWaNumber = function (num) {
        var clean = String(num || '').replace(/\D+/g, '');
        return clean || '6281380794779';
    };

    MD.buildProductWaUrl = function (product, settings) {
        var s = settings || MD.getSettings();
        var wa = MD.sanitizeWaNumber(s.whatsapp_number);
        var lines = [
            'Halo Admin *' + (s.store_name || 'Marhaba Karpet') + '* (Binaan Al-Barkat),',
            'Saya ingin tanya harga & ketersediaan produk berikut:',
            '- Produk: *' + (product.name || '') + '* (SKU: ' + (product.sku || '-') + ')',
            '- Spesifikasi: ' + (product.thickness || '-') + ' • ' + (product.material || '-'),
            '',
            'Mohon info harga ecer / reseller serta program Free Ongkir ke lokasi saya.'
        ];
        return 'https://wa.me/' + wa + '?text=' + encodeURIComponent(lines.join('\n'));
    };

    MD.buildOrderWaUrl = function (order, settings) {
        var s = settings || MD.getSettings();
        var wa = MD.sanitizeWaNumber(s.whatsapp_number);
        var typeLabel = order.buyer_type === 'reseller' ? 'Reseller / Grosir' : 'Pembeli Langsung';
        var lines = [
            'Halo Admin *' + (s.store_name || 'Marhaba Karpet') + '* (Binaan Al-Barkat),',
            order.order_source === 'manual' ? 'Berikut salinan *Nota Manual* transaksi:' : 'Saya ingin konfirmasi pesanan *Nota Harga Fix*:',
            '',
            'No. Nota: *' + order.invoice_number + '*',
            'Tipe Pembeli: ' + typeLabel,
            'Nama: ' + order.customer_name
        ];
        if (order.customer_city) lines.push('Tujuan: ' + order.customer_city);
        lines.push('');
        lines.push('*Rincian Barang:*');
        (order.items || []).forEach(function (item, idx) {
            var dim = item.dimension_label ? ' (' + item.dimension_label + ')' : '';
            lines.push((idx + 1) + '. ' + item.item_name + dim + ' × ' + item.qty + ' = ' + MD.formatRupiah(item.line_total));
        });
        lines.push('');
        if ((Number(order.discount_amount) || 0) > 0) {
            lines.push('Diskon: -' + MD.formatRupiah(order.discount_amount));
        }
        lines.push('Ongkos Kirim: *FREE ONGKIR SELURUH INDONESIA (Rp 0)*');
        lines.push('Total Tagihan: *' + MD.formatRupiah(order.total_amount) + '*');
        var dp = Number(order.dp_amount) || 0;
        if (dp > 0) {
            lines.push('Uang Muka (DP): ' + MD.formatRupiah(dp));
            lines.push('Sisa Tagihan: *' + MD.formatRupiah(Math.max(0, Number(order.total_amount) - dp)) + '*');
        }
        lines.push('');
        lines.push('(Demo interaktif • ' + (s.domain_primary || 'karpetmarhaba.com') + ')');
        return 'https://wa.me/' + wa + '?text=' + encodeURIComponent(lines.join('\n'));
    };

    // ------------------------------------------------------------------------
    // Store initialization & persistence
    // ------------------------------------------------------------------------
    MD.loadData = function () {
        if (memoryState) return memoryState;
        var raw = readStorage(STORAGE_KEY);
        if (raw) {
            try {
                var parsed = JSON.parse(raw);
                if (parsed && parsed.settings && Array.isArray(parsed.products) && Array.isArray(parsed.orders)) {
                    memoryState = parsed;
                    return memoryState;
                }
            } catch (e) { /* re-seed below */ }
        }
        memoryState = MD.createSeedData();
        writeStorage(STORAGE_KEY, JSON.stringify(memoryState));
        return memoryState;
    };

    MD.saveData = function (data) {
        memoryState = data;
        return writeStorage(STORAGE_KEY, JSON.stringify(data));
    };

    MD.resetDemo = function () {
        memoryState = MD.createSeedData();
        writeStorage(STORAGE_KEY, JSON.stringify(memoryState));
        return memoryState;
    };

    // ------------------------------------------------------------------------
    // Read / Write API
    // ------------------------------------------------------------------------
    MD.getSettings = function () {
        return clone(MD.loadData().settings);
    };

    MD.updateSettings = function (patch) {
        var data = MD.loadData();
        Object.keys(patch || {}).forEach(function (k) {
            data.settings[k] = patch[k];
        });
        MD.saveData(data);
        return clone(data.settings);
    };

    MD.getCategories = function () {
        return MD.loadData().categories.slice().sort(function (a, b) {
            return (a.sort_order || 0) - (b.sort_order || 0);
        });
    };

    MD.getCategoryMap = function () {
        var map = {};
        MD.getCategories().forEach(function (c) { map[c.id] = c; });
        return map;
    };

    MD.enrichProduct = function (p, catMap) {
        if (!p) return null;
        var map = catMap || MD.getCategoryMap();
        var cat = map[p.category_id] || null;
        var copy = clone(p);
        copy.category = cat;
        copy.category_name = cat ? cat.name : '';
        copy.category_slug = cat ? cat.slug : '';
        copy.unit_label = MD.getUnitLabel(copy);
        copy.calc_mode = MD.getCalcMode(copy);
        copy.unit_step_m = MD.getUnitStepMeters(copy);
        copy.has_price = MD.hasPrice(copy);
        return copy;
    };

    MD.getProducts = function () {
        var data = MD.loadData();
        var catMap = {};
        data.categories.forEach(function (c) { catMap[c.id] = c; });
        return data.products
            .slice()
            .sort(function (a, b) {
                return (a.sort_order || 0) - (b.sort_order || 0) || (a.id || 0) - (b.id || 0);
            })
            .map(function (p) { return MD.enrichProduct(p, catMap); });
    };

    MD.getProductBySlug = function (slug) {
        var all = MD.getProducts();
        return all.find(function (p) { return p.slug === slug; }) || null;
    };

    MD.getProductById = function (id) {
        var num = Number(id);
        var all = MD.getProducts();
        return all.find(function (p) { return Number(p.id) === num; }) || null;
    };

    MD.saveProduct = function (payload, editId) {
        var data = MD.loadData();
        var priceRetail = payload.price_retail === '' || payload.price_retail == null ? 0 : Math.max(0, Math.round(Number(payload.price_retail) || 0));
        var priceReseller = payload.price_reseller === '' || payload.price_reseller == null ? 0 : Math.max(0, Math.round(Number(payload.price_reseller) || 0));
        var minQty = payload.min_reseller_qty === '' || payload.min_reseller_qty == null ? 3 : Math.max(1, Math.round(Number(payload.min_reseller_qty) || 3));
        var unitType = MD.UNIT_TYPES[payload.unit_type] ? payload.unit_type : 'sqm';

        if (editId) {
            var idx = data.products.findIndex(function (p) { return Number(p.id) === Number(editId); });
            if (idx === -1) return null;
            var existing = data.products[idx];
            var unitChanged = existing.unit_type !== unitType;
            var updated = Object.assign({}, existing, {
                category_id: Number(payload.category_id) || existing.category_id,
                sku: String(payload.sku || existing.sku).trim(),
                name: String(payload.name || existing.name).trim(),
                unit_type: unitType,
                stock_status: payload.stock_status || existing.stock_status || 'Tersedia',
                price_retail: priceRetail,
                price_reseller: priceReseller,
                min_reseller_qty: minQty,
                badge: String(payload.badge || '').trim(),
                thickness: String(payload.thickness || existing.thickness).trim(),
                material: String(payload.material || existing.material).trim(),
                origin: String(payload.origin || existing.origin).trim(),
                sort_order: Math.max(0, Number(payload.sort_order) || 0),
                image_path: String(payload.image_path || existing.image_path).trim(),
                description: String(payload.description || '').trim(),
                standard_sizes_json: unitChanged ? MD.defaultSizesForUnit(unitType) : (existing.standard_sizes_json || MD.defaultSizesForUnit(unitType))
            });
            data.products[idx] = updated;
            MD.saveData(data);
            return MD.enrichProduct(updated);
        }

        var id = data.nextIds.product++;
        var baseSlug = MD.slugify(payload.name);
        var slug = baseSlug;
        var suffix = 2;
        while (data.products.some(function (p) { return p.slug === slug; })) {
            slug = baseSlug + '-' + suffix++;
        }

        var newProduct = {
            id: id,
            category_id: Number(payload.category_id) || 1,
            slug: slug,
            sku: String(payload.sku || ('MK-' + id)).trim(),
            name: String(payload.name || 'Produk Baru').trim(),
            badge: String(payload.badge || '').trim(),
            image_path: String(payload.image_path || 'images/ig/DRgl__akpe0_1.jpg').trim(),
            unit_type: unitType,
            price_retail: priceRetail,
            price_reseller: priceReseller,
            min_reseller_qty: minQty,
            thickness: String(payload.thickness || 'Tebal 12 mm').trim(),
            material: String(payload.material || 'Polypropylene Heatset Turki').trim(),
            origin: String(payload.origin || 'Impor Asli Turki').trim(),
            stock_status: payload.stock_status || 'Tersedia',
            description: String(payload.description || '').trim(),
            standard_sizes_json: MD.defaultSizesForUnit(unitType),
            advisor_tags_json: { rooms: ['masjid', 'kantor', 'rumah', 'reseller'], sizes: ['kecil', 'sedang'], budgets: ['nyaman'] },
            is_featured: false,
            sort_order: Math.max(0, Number(payload.sort_order) || id)
        };
        data.products.push(newProduct);
        var saved = MD.saveData(data);
        if (!saved && /^data:/i.test(newProduct.image_path)) {
            // Quota fallback: revert to default showroom image so the save succeeds
            newProduct.image_path = 'images/ig/DRgl__akpe0_1.jpg';
            MD.saveData(data);
        }
        return MD.enrichProduct(newProduct);
    };

    MD.deleteProduct = function (id) {
        var data = MD.loadData();
        data.products = data.products.filter(function (p) { return Number(p.id) !== Number(id); });
        MD.saveData(data);
    };

    MD.getAddons = function () {
        return MD.loadData().addons.slice().filter(function (a) { return a.is_active; }).sort(function (a, b) {
            return (a.sort_order || 0) - (b.sort_order || 0);
        });
    };

    MD.getPortfolios = function () {
        return MD.loadData().portfolios.slice().sort(function (a, b) {
            return (a.sort_order || 0) - (b.sort_order || 0);
        });
    };

    MD.getInstagramPosts = function (limit) {
        var list = MD.loadData().instagramPosts.slice().sort(function (a, b) {
            return new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime();
        });
        return limit ? list.slice(0, limit) : list;
    };

    MD.getOrders = function () {
        return clone(MD.loadData().orders).sort(function (a, b) {
            return new Date(b.issued_at).getTime() - new Date(a.issued_at).getTime() || (b.id || 0) - (a.id || 0);
        });
    };

    MD.getOrderByInvoice = function (invoice) {
        if (!invoice) return null;
        var found = MD.getOrders().find(function (o) { return o.invoice_number === invoice; });
        return found || null;
    };

    MD.getOrderById = function (id) {
        var found = MD.getOrders().find(function (o) { return Number(o.id) === Number(id); });
        return found || null;
    };

    MD.updateOrderStatus = function (id, status, paymentStatus) {
        var data = MD.loadData();
        var target = data.orders.find(function (o) { return Number(o.id) === Number(id); });
        if (!target) return null;
        if (status) target.status = status;
        if (paymentStatus) target.payment_status = paymentStatus;
        MD.saveData(data);
        return clone(target);
    };

    MD.deleteOrder = function (id) {
        var data = MD.loadData();
        data.orders = data.orders.filter(function (o) { return Number(o.id) !== Number(id); });
        MD.saveData(data);
    };

    MD.saveManualOrder = function (payload, editId) {
        var data = MD.loadData();
        var items = (payload.items || []).map(function (it) {
            var qty = Math.max(1, Math.round(Number(it.qty) || 1));
            var price = Math.max(0, Math.round(Number(it.unit_price) || 0));
            return {
                product_id: it.product_id ? Number(it.product_id) : null,
                item_name: String(it.item_name || '').trim(),
                size_mode: 'manual',
                dimension_label: String(it.dimension_label || '').trim(),
                width_m: null,
                length_m: null,
                area_sqm: null,
                qty: qty,
                unit_price: price,
                addons_json: [],
                addons_amount: 0,
                line_total: qty * price
            };
        }).filter(function (it) { return it.item_name !== ''; });

        var subtotal = items.reduce(function (sum, it) { return sum + it.line_total; }, 0);
        var discount = Math.min(subtotal, Math.max(0, Math.round(Number(payload.discount_amount) || 0)));
        var total = Math.max(0, subtotal - discount);
        var dp = Math.min(total, Math.max(0, Math.round(Number(payload.dp_amount) || 0)));

        if (editId) {
            var idx = data.orders.findIndex(function (o) { return Number(o.id) === Number(editId); });
            if (idx === -1) return null;
            var cur = data.orders[idx];
            var upd = Object.assign({}, cur, {
                buyer_type: payload.buyer_type === 'retail' ? 'retail' : 'reseller',
                customer_name: String(payload.customer_name || cur.customer_name).trim(),
                customer_phone: String(payload.customer_phone || '').trim(),
                customer_city: String(payload.customer_city || '').trim(),
                customer_address: String(payload.customer_address || '').trim(),
                subtotal: subtotal,
                addons_total: 0,
                discount_amount: discount,
                shipping_cost: 0,
                total_amount: total,
                dp_amount: dp,
                status: payload.status || cur.status,
                payment_status: payload.payment_status || cur.payment_status,
                notes: String(payload.notes || '').trim(),
                items: items
            });
            data.orders[idx] = upd;
            MD.saveData(data);
            return clone(upd);
        }

        var invoice = MD.generateInvoiceNumber('MK-MNL');
        var newOrder = {
            id: data.nextIds.order++,
            invoice_number: invoice,
            order_source: 'manual',
            buyer_type: payload.buyer_type === 'retail' ? 'retail' : 'reseller',
            customer_name: String(payload.customer_name || 'Pelanggan Showroom').trim(),
            customer_phone: String(payload.customer_phone || '').trim(),
            customer_city: String(payload.customer_city || '').trim(),
            customer_address: String(payload.customer_address || '').trim(),
            subtotal: subtotal,
            addons_total: 0,
            discount_amount: discount,
            shipping_cost: 0,
            total_amount: total,
            dp_amount: dp,
            status: payload.status || 'Dikonfirmasi WA',
            payment_status: payload.payment_status || (dp >= total && total > 0 ? 'Lunas' : (dp > 0 ? 'DP' : 'Belum Bayar')),
            notes: String(payload.notes || '').trim(),
            issued_at: new Date().toISOString(),
            items: items
        };
        data.orders.unshift(newOrder);
        MD.saveData(data);
        return clone(newOrder);
    };

    // ------------------------------------------------------------------------
    // Demo Admin Auth (session-only flag, instant demo entry)
    // ------------------------------------------------------------------------
    MD.isAdminLoggedIn = function () {
        return readStorage(AUTH_KEY) === '1';
    };

    MD.loginAdmin = function (email, password) {
        var e = String(email || '').trim().toLowerCase();
        var p = String(password || '');
        if ((e === 'admin@karpetmarhaba.com' && p === 'marhaba2026') || (e && p.length >= 4)) {
            writeStorage(AUTH_KEY, '1');
            return { ok: true };
        }
        return { ok: false, message: 'Gunakan akun demo: admin@karpetmarhaba.com / marhaba2026' };
    };

    MD.quickDemoLogin = function () {
        writeStorage(AUTH_KEY, '1');
        return true;
    };

    MD.logoutAdmin = function () {
        removeStorage(AUTH_KEY);
    };

    // ------------------------------------------------------------------------
    // Global Demo Toast
    // ------------------------------------------------------------------------
    var toastTimer = null;
    MD.toast = function (message, kind) {
        if (typeof document === 'undefined') return;
        var el = document.getElementById('mk-demo-toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'mk-demo-toast';
            el.className = 'no-print';
            el.setAttribute('role', 'status');
            el.setAttribute('aria-live', 'polite');
            document.body.appendChild(el);
        }
        el.textContent = message;
        el.className = 'no-print is-visible' + (kind === 'success' ? ' is-success' : (kind === 'error' ? ' is-error' : ''));
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            el.classList.remove('is-visible');
        }, 2800);
    };
})(window);
