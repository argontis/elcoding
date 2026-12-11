@if (session('error'))
    <div style="background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c; padding: 14px 16px; border-radius: 12px; margin-bottom: 18px; font-size: 13.5px; line-height: 1.5;">
        <strong><i class="fas fa-exclamation-circle"></i> Gagal:</strong> {{ session('error') }}
    </div>
@endif

@if ($errors->any())
    <div style="background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c; padding: 14px 16px; border-radius: 12px; margin-bottom: 18px; font-size: 13.5px; line-height: 1.5;">
        <div style="font-weight: 800; margin-bottom: 6px;">
            <i class="fas fa-exclamation-triangle"></i> Mohon perbaiki data berikut:
        </div>
        <ul style="margin: 0; padding-left: 18px;">
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
        @if ($errors->has('email') && ! auth()->check())
            <div style="margin-top: 10px;">
                <a href="{{ route('login', ['redirect' => request()->getRequestUri()]) }}"
                   style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 8px; background: #1c6296; color: #ffffff; text-decoration: none; font-size: 12.5px; font-weight: 700;">
                    <i class="fas fa-sign-in-alt"></i> Login Sekarang
                </a>
            </div>
        @endif
    </div>
@endif
