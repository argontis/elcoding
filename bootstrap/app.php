<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->append(\App\Http\Middleware\SecurityHeaders::class);
        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets::class,
            \App\Http\Middleware\TrackVisitor::class,
            // \App\Http\Middleware\RemoveHtmlComments::class,
        ]);

        $middleware->redirectUsersTo(function (\Illuminate\Http\Request $request) {
            $user = auth()->user();
            if ($user && $user->isAdminOrMentor()) {
                return '/admin/dashboard';
            }
            if ($user && $user->isPendingRole()) {
                return '/pilih-peran';
            }
            if ($user && $user->isSeminarParticipant()) {
                return $user->seminarProfile ? '/seminar/dashboard' : '/register-seminar';
            }
            if ($user && $user->isPklStudent()) {
                $hasCourse = \App\Models\Order::where('user_email', $user->email)->where('status', 'PAID')->exists();
                $hasEvent = \App\Models\EventOrder::where('user_email', $user->email)->where('status', 'PAID')->exists();
                if ($hasCourse || $hasEvent) {
                    return '/pkl/dashboard';
                }
            }
            return '/member/dashboard';
        });

        $middleware->alias([
            'admin'          => \App\Http\Middleware\EnsureUserIsAdmin::class,
            'pkl.access'     => \App\Http\Middleware\CheckPklAccess::class,
            'seminar.access' => \App\Http\Middleware\EnsureUserIsSeminarParticipant::class,
        ]);

        $middleware->validateCsrfTokens(except: [
            'xendit/callback',
            'xendit/layanan/callback',
            'api/icecorp/*',
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
