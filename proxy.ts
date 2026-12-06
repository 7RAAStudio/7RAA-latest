import { NextResponse, type NextRequest } from 'next/server';
import { isLocale } from './app/site-details';

const languageCookie = '7raa-lang';

export function proxy(request: NextRequest) {
  const requested = request.nextUrl.searchParams.get('lang');
  const saved = request.cookies.get(languageCookie)?.value;
  const preferred = request.headers.get('accept-language')?.slice(0, 2).toLowerCase();
  const locale = isLocale(requested) ? requested : isLocale(saved) ? saved : isLocale(preferred) ? preferred : 'en';
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-7raa-language', locale);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (isLocale(requested) && requested !== saved) {
    response.cookies.set(languageCookie, requested, { path: '/', maxAge: 31_536_000, sameSite: 'lax' });
  }
  return response;
}

export const config = { matcher: ['/'] };
