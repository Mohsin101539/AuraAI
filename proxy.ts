import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export default function proxy(request: NextRequest) {
  // Check if we are accessing the dashboard
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    // Check for our custom auth cookie or standard supabase cookie
    const hasAuthCookie = request.cookies.has('aura_auth') || 
      Array.from(request.cookies.getAll()).some(c => c.name.startsWith('sb-') && c.name.endsWith('-auth-token'));
    
    if (!hasAuthCookie) {
      // Redirect to login if not authenticated
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
