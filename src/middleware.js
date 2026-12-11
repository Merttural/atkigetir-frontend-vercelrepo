import { NextResponse } from 'next/server';
import { homepageMarkdown, notFoundMarkdown } from '@/lib/agentDocs';

/**
 * Next.js Middleware
 * Security headers, redirects ve diğer request-level işlemler için
 * 
 * NOT: SSL/HTTPS redirect Vercel tarafından otomatik yönetilir.
 * Bu middleware sadece ek güvenlik ve yönlendirmeler için kullanılır.
 */

const KNOWN_PREFIXES = [
  '/urunler',
  '/products',
  '/blog',
  '/sss',
  '/hakkimizda',
  '/iletisim',
  '/newsletter',
  '/partnerlik',
  '/privacy',
  '/terms',
  '/kvkk',
  '/cerez-politikasi',
  '/gizlilik',
  '/kosullar',
  '/images',
  '/llms.txt',
  '/sitemap.xml',
  '/robots.txt',
  '/manifest.json',
  '/favicon.ico',
];

function wantsMarkdown(request) {
  const accept = request.headers.get('accept') || '';
  return accept.toLowerCase().includes('text/markdown');
}

function isKnownPath(pathname) {
  if (pathname === '/' || pathname === '') return true;
  return KNOWN_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

function applySecurityHeaders(response) {
  response.headers.set(
    'Strict-Transport-Security',
    'max-age=63072000; includeSubDomains; preload'
  );
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), interest-cohort=()'
  );
  response.headers.set('Vary', 'Accept');
  return response;
}

function markdownResponse(body, status) {
  return applySecurityHeaders(new NextResponse(body, {
    status,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  }));
}

export function middleware(request) {
  try {
    if (wantsMarkdown(request)) {
      const { pathname } = request.nextUrl;
      if (pathname === '/' || pathname === '') {
        return markdownResponse(homepageMarkdown, 200);
      }
      if (!isKnownPath(pathname)) {
        return markdownResponse(notFoundMarkdown, 404);
      }
    }

    return applySecurityHeaders(NextResponse.next());
  } catch (error) {
    // Hata durumunda basit response döndür (production'da log yok)
    if (process.env.NODE_ENV === 'development') {
      console.error('Middleware error:', error);
    }
    return NextResponse.next();
  }
}

// Middleware'in çalışacağı path'ler
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

/**
 * SSL/HTTPS Yönlendirme Notu:
 * 
 * Vercel otomatik olarak SSL sertifikası sağlar ve HTTP → HTTPS redirect yapar.
 * Bu işlem hosting seviyesinde yapılır, kod içinde yapılmasına gerek yoktur.
 * 
 * Vercel Dashboard'da:
 * 1. Project Settings → Domains
 * 2. Domain'iniz için "Force HTTPS" seçeneğini aktif edin
 * 3. SSL sertifikası otomatik olarak Let's Encrypt tarafından sağlanır
 * 
 * www/non-www redirect için:
 * Vercel Dashboard → Project Settings → Domains → Redirects sekmesinden yönetilebilir
 */
