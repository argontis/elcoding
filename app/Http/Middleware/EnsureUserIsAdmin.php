<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserIsAdmin
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (!auth()->check()) {
            return redirect()->route('login');
        }

        if (!auth()->user()->isAdminOrMentor()) {
            if (auth()->user()->isPendingRole()) {
                return redirect()->route('register.choose-role');
            }
            if (auth()->user()->isSeminarParticipant()) {
                return redirect()->route('seminar.dashboard')->with('error', 'Anda tidak memiliki akses ke halaman admin.');
            }
            if (auth()->user()->isPklStudent()) {
                return redirect()->route('pkl.dashboard')->with('error', 'Anda tidak memiliki akses ke halaman admin.');
            }
            return redirect()->route('member.dashboard')->with('error', 'Anda tidak memiliki akses ke halaman admin.');
        }

        return $next($request);
    }
}
