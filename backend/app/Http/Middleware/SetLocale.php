<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Enums\Locale;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        app()->setLocale($this->resolveLocale($request)->value);

        return $next($request);
    }

    /**
     * Resolve the locale for the current request.
     *
     * Priority: authenticated user preference, Accept-Language header, app default.
     */
    private function resolveLocale(Request $request): Locale
    {
        $user = auth()->user();

        if ($user?->locale !== null) {
            return $user->locale;
        }

        $headerLocale = $request->getPreferredLanguage(Locale::values());

        if ($headerLocale !== null) {
            $locale = Locale::tryFrom($headerLocale);

            if ($locale !== null) {
                return $locale;
            }
        }

        return Locale::default();
    }
}
