@php
    $rawWa = \App\Models\Setting::getValue('contact_whatsapp_chat', '6281476652656');
    $waDigits = preg_replace('/\D+/', '', (string) $rawWa) ?: '6281476652656';
    if (str_starts_with($waDigits, '0')) {
        $waDigits = '62' . substr($waDigits, 1);
    } elseif (str_starts_with($waDigits, '8')) {
        $waDigits = '62' . $waDigits;
    }
    $waPaymentLink = 'https://wa.me/' . $waDigits . '?text=' . urlencode('Halo Admin Elcoding, saya ingin informasi pembayaran untuk pendaftaran "' . ($eventTitle ?? 'Event') . '".');
@endphp

<div style="margin-bottom: 18px; padding: 14px 16px; border-radius: 12px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1e3a8a; font-size: 12.5px; line-height: 1.55;">
    <div style="font-weight: 800; margin-bottom: 4px;">
        <i class="fas fa-wallet"></i> Pembayaran &amp; Upload Bukti Transfer (Wajib)
    </div>
    <div>
        Lakukan pembayaran sesuai nominal biaya event, lalu unggah bukti transfer/pembayaran (JPG, PNG, atau PDF, maks. 5 MB).
        <a href="{{ $waPaymentLink }}" target="_blank" rel="noopener noreferrer" style="color: #059669; font-weight: 700; text-decoration: underline;">
            Tanya rekening / konfirmasi via WhatsApp Admin
        </a>.
    </div>
</div>

<div class="form-group" style="margin-bottom: 18px;">
    <label class="form-label" style="display: block; font-size: 14px; font-weight: 600; color: #374151; margin-bottom: 6px;" for="payment_proof">
        Bukti Pembayaran <span style="color: #dc2626;">*</span>
    </label>
    <label for="payment_proof"
           style="display: block; border: 2px dashed #93c5fd; border-radius: 12px; padding: 18px; text-align: center; cursor: pointer; background: #f8fafc; transition: border-color 0.2s;">
        <input type="file"
               id="payment_proof"
               name="payment_proof"
               accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
               required
               style="position: absolute; width: 1px; height: 1px; opacity: 0; overflow: hidden;"
               onchange="previewStaticPaymentProof(this)">
        <div id="staticProofPlaceholder">
            <div style="font-size: 24px; color: #1c6296; margin-bottom: 6px;">
                <i class="fas fa-cloud-upload-alt"></i>
            </div>
            <div style="font-size: 13px; font-weight: 700; color: #1e293b;">Klik untuk memilih bukti pembayaran</div>
            <div style="font-size: 11.5px; color: #64748b; margin-top: 2px;">Format JPG, JPEG, PNG, atau PDF &bull; Maksimal 5 MB</div>
        </div>
        <div id="staticProofSelected" style="display: none;">
            <img id="staticProofImg" src="" alt="Preview Bukti Pembayaran" style="display: none; max-height: 160px; margin: 0 auto 8px; border-radius: 8px; border: 1px solid #cbd5e1;">
            <div id="staticProofFileName" style="font-size: 12.5px; font-weight: 700; color: #059669;"></div>
            <div style="font-size: 11px; color: #64748b; text-decoration: underline; margin-top: 4px;">Klik untuk mengganti file</div>
        </div>
    </label>
</div>

<script>
    function previewStaticPaymentProof(input) {
        var file = input.files && input.files[0];
        var placeholder = document.getElementById('staticProofPlaceholder');
        var selected = document.getElementById('staticProofSelected');
        var img = document.getElementById('staticProofImg');
        var nameEl = document.getElementById('staticProofFileName');
        if (!placeholder || !selected || !nameEl) return;

        if (!file) {
            placeholder.style.display = 'block';
            selected.style.display = 'none';
            return;
        }

        placeholder.style.display = 'none';
        selected.style.display = 'block';
        nameEl.textContent = file.name;

        if (img && file.type && file.type.startsWith('image/')) {
            var reader = new FileReader();
            reader.onload = function (ev) {
                img.src = ev.target.result;
                img.style.display = 'block';
            };
            reader.readAsDataURL(file);
        } else if (img) {
            img.style.display = 'none';
        }
    }
</script>
