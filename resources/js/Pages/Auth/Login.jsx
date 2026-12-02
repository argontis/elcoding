import { useEffect, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowRight,
    CreditCard,
    Eye,
    EyeOff,
    Info,
    Loader2,
    Lock,
    ShieldCheck,
    User,
    Wifi,
} from 'lucide-react';
import InputError from '@/Components/InputError';
import { Badge } from '@/Components/ui/badge';
import { Button } from '@/Components/ui/button';
import { Card } from '@/Components/ui/card';
import { Checkbox } from '@/Components/ui/checkbox';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Separator } from '@/Components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/Components/ui/tabs';

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);
    const [mode, setMode] = useState('credential');

    const credentialForm = useForm({
        email: '',
        password: '',
        remember: false,
        login_method: 'credential',
    });

    const kartuForm = useForm({
        nomor_kartu: '',
        login_method: 'kartu',
    });

    useEffect(() => {
        return () => {
            credentialForm.reset('password');
        };
    }, []);

    const handleModeChange = (nextMode) => {
        setMode(nextMode);
        credentialForm.clearErrors();
        kartuForm.clearErrors();
    };

    const submitCredential = (e) => {
        e.preventDefault();
        credentialForm.post(route('login'));
    };

    const submitKartu = (e) => {
        e.preventDefault();
        kartuForm.post(route('login'));
    };

    return (
        <div className="min-h-screen w-full bg-muted/40 flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <Head title="Sign In" />

            <Card className="w-full max-w-4xl overflow-hidden border-border/80 shadow-xl grid grid-cols-1 lg:grid-cols-12">
                {/* Left Brand Panel */}
                <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-[#0f3460] to-[#1974d2] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute -top-20 -right-20 size-56 rounded-full bg-white/5 pointer-events-none" />
                    <div className="absolute -bottom-24 -left-16 size-64 rounded-full bg-cyan-400/10 pointer-events-none" />

                    <div className="relative z-10 flex items-center justify-between lg:block">
                        <div className="inline-flex items-center gap-3">
                            <div className="size-11 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm flex items-center justify-center shadow-sm">
                                <Lock className="size-5 text-cyan-300" />
                            </div>
                            <div>
                                <div className="font-heading text-lg font-bold tracking-tight leading-none">
                                    ELCODING.ID
                                </div>
                                <div className="text-xs text-blue-100/80 mt-1">
                                    Portal Autentikasi Terpadu
                                </div>
                            </div>
                        </div>
                        <Badge
                            variant="outline"
                            className="lg:hidden border-white/25 bg-white/10 text-white"
                        >
                            SSO &amp; RFID
                        </Badge>
                    </div>

                    <div className="relative z-10 hidden lg:block my-8 space-y-4">
                        <Badge
                            variant="outline"
                            className="border-cyan-300/30 bg-cyan-400/10 text-cyan-200"
                        >
                            <ShieldCheck className="size-3.5" />
                            Akses Aman &amp; Terenkripsi
                        </Badge>
                        <h1 className="font-heading text-3xl font-bold tracking-tight leading-tight text-white">
                            Masuk ke Dashboard &amp; Ekosistem Belajar
                        </h1>
                        <p className="text-sm text-blue-100/85 leading-relaxed">
                            Gunakan akun email Anda atau tempelkan nomor kartu
                            RFID untuk mengakses portal PKL, seminar, dan
                            layanan Elcoding.
                        </p>
                    </div>

                    <div className="relative z-10 hidden lg:flex items-center justify-between text-xs text-blue-100/70 pt-6 border-t border-white/10">
                        <span>Member, PKL &amp; Seminar</span>
                        <span>v2.0</span>
                    </div>
                </div>

                {/* Right Form Panel */}
                <div className="lg:col-span-7 bg-card p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                    <div className="w-full max-w-md mx-auto space-y-6">
                        {/* Inline Access Notice (replaces overlapping floating badge) */}
                        <div className="flex items-start gap-3 rounded-xl border border-blue-200/80 bg-blue-50/70 px-3.5 py-2.5 text-slate-700">
                            <Info className="size-4 text-primary shrink-0 mt-0.5" />
                            <div className="text-xs leading-relaxed">
                                <span className="font-semibold text-foreground">
                                    Info Akses Dashboard:{' '}
                                </span>
                                Dashboard PKL/Magang dapat diakses setelah login
                                dan berlangganan program.
                            </div>
                        </div>

                        <div className="space-y-1">
                            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                                Selamat Datang Kembali
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Pilih metode masuk yang paling nyaman untuk Anda.
                            </p>
                        </div>

                        {status && (
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                                {status}
                            </div>
                        )}

                        <Tabs
                            value={mode}
                            onValueChange={handleModeChange}
                            className="w-full"
                        >
                            <TabsList>
                                <TabsTrigger value="credential">
                                    <User className="size-3.5" />
                                    Email / Username
                                </TabsTrigger>
                                <TabsTrigger value="kartu">
                                    <CreditCard className="size-3.5" />
                                    Nomor Kartu / RFID
                                </TabsTrigger>
                            </TabsList>

                            {/* Credential Login Tab */}
                            <TabsContent value="credential" className="pt-2">
                                <form
                                    onSubmit={submitCredential}
                                    className="space-y-4"
                                >
                                    <div className="space-y-1.5">
                                        <Label htmlFor="email">
                                            Username atau Email
                                        </Label>
                                        <div className="relative">
                                            <User className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <Input
                                                id="email"
                                                type="text"
                                                name="email"
                                                value={
                                                    credentialForm.data.email
                                                }
                                                placeholder="nama@email.com"
                                                autoComplete="username"
                                                className="pl-9"
                                                onChange={(e) =>
                                                    credentialForm.setData(
                                                        'email',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            />
                                        </div>
                                        <InputError
                                            message={
                                                credentialForm.errors.email
                                            }
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password">
                                                Password
                                            </Label>
                                            {canResetPassword && (
                                                <Link
                                                    href={route(
                                                        'password.request',
                                                    )}
                                                    className="text-xs font-medium text-primary hover:underline"
                                                >
                                                    Lupa password?
                                                </Link>
                                            )}
                                        </div>
                                        <div className="relative">
                                            <Lock className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <Input
                                                id="password"
                                                type={
                                                    showPassword
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                name="password"
                                                value={
                                                    credentialForm.data.password
                                                }
                                                placeholder="Masukkan password"
                                                autoComplete="current-password"
                                                className="pl-9 pr-10"
                                                onChange={(e) =>
                                                    credentialForm.setData(
                                                        'password',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowPassword(
                                                        !showPassword,
                                                    )
                                                }
                                                aria-label={
                                                    showPassword
                                                        ? 'Sembunyikan password'
                                                        : 'Tampilkan password'
                                                }
                                                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="size-4" />
                                                ) : (
                                                    <Eye className="size-4" />
                                                )}
                                            </button>
                                        </div>
                                        <InputError
                                            message={
                                                credentialForm.errors.password
                                            }
                                        />
                                    </div>

                                    <div className="flex items-center gap-2 pt-0.5">
                                        <Checkbox
                                            id="remember"
                                            checked={
                                                credentialForm.data.remember
                                            }
                                            onCheckedChange={(checked) =>
                                                credentialForm.setData(
                                                    'remember',
                                                    Boolean(checked),
                                                )
                                            }
                                        />
                                        <Label
                                            htmlFor="remember"
                                            className="text-xs font-medium text-muted-foreground cursor-pointer"
                                        >
                                            Ingat sesi saya
                                        </Label>
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={credentialForm.processing}
                                        className="w-full"
                                    >
                                        {credentialForm.processing ? (
                                            <>
                                                <Loader2 className="size-4 animate-spin" />
                                                Memproses...
                                            </>
                                        ) : (
                                            <>
                                                Masuk ke Akun
                                                <ArrowRight className="size-4" />
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </TabsContent>

                            {/* Card / RFID Login Tab */}
                            <TabsContent value="kartu" className="pt-2">
                                <form
                                    onSubmit={submitKartu}
                                    className="space-y-4"
                                >
                                    <div className="space-y-1.5">
                                        <Label htmlFor="nomor_kartu">
                                            Nomor Kartu atau UID RFID
                                        </Label>
                                        <div className="relative">
                                            <CreditCard className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <Input
                                                id="nomor_kartu"
                                                type="text"
                                                name="nomor_kartu"
                                                value={
                                                    kartuForm.data.nomor_kartu
                                                }
                                                placeholder="Contoh: 1234567890"
                                                inputMode="numeric"
                                                autoFocus
                                                className="pl-9 font-mono tracking-wider"
                                                onChange={(e) =>
                                                    kartuForm.setData(
                                                        'nomor_kartu',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            />
                                        </div>
                                        <InputError
                                            message={
                                                kartuForm.errors.nomor_kartu
                                            }
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={kartuForm.processing}
                                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                                    >
                                        {kartuForm.processing ? (
                                            <>
                                                <Loader2 className="size-4 animate-spin" />
                                                Memverifikasi...
                                            </>
                                        ) : (
                                            <>
                                                <CreditCard className="size-4" />
                                                Masuk dengan Kartu
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </TabsContent>
                        </Tabs>

                        <Separator />

                        {/* RFID Kiosk Quick Link */}
                        <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="size-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                                    <Wifi className="size-4" />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-xs font-semibold text-foreground">
                                        Quick RFID Tap Login
                                    </div>
                                    <div className="text-xs text-muted-foreground truncate">
                                        Tempelkan kartu RFID di perangkat kiosk
                                    </div>
                                </div>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                asChild
                                className="shrink-0 border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
                            >
                                <Link href="/presensi-rfid">
                                    Kiosk
                                    <ArrowRight className="size-3.5" />
                                </Link>
                            </Button>
                        </div>

                        <p className="text-center text-xs text-muted-foreground">
                            Belum punya akun?{' '}
                            <Link
                                href="/register"
                                className="font-semibold text-primary hover:underline"
                            >
                                Daftar Di Sini
                            </Link>
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
}
