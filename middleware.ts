import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const CASE_SENSITIVE_REDIRECTS: Record<string, string> = {
  '/HOME': '/',
  '/home': '/',
  '/PRODUCT': '/products',
  '/product': '/products',
  '/ABOUTUS': '/about',
  '/aboutus': '/about',
  '/FAQ': '/faq',
  '/NEW': '/news',
  '/new': '/news',
  '/NEWS': '/news',
  '/CONTACT': '/contact',
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const target = CASE_SENSITIVE_REDIRECTS[pathname]
  if (target && target !== pathname) {
    const url = request.nextUrl.clone()
    url.pathname = target
    return NextResponse.redirect(url, 301)
  }
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/HOME',
    '/home',
    '/PRODUCT',
    '/product',
    '/ABOUTUS',
    '/aboutus',
    '/FAQ',
    '/NEW',
    '/new',
    '/NEWS',
    '/CONTACT',
  ],
}
