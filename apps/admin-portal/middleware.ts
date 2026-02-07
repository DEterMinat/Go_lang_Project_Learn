import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value
  
  // Protect all routes except login, images, and public assets
  if (!token && 
      !request.nextUrl.pathname.startsWith('/login') && 
      !request.nextUrl.pathname.startsWith('/images') && 
      !request.nextUrl.pathname.startsWith('/_next')) {
       return NextResponse.redirect(new URL('/login', request.url))
  }
 
  // If token exists and trying to access login, redirect to dashboard
  if (token && request.nextUrl.pathname.startsWith('/login')) {
       return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}
 
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
