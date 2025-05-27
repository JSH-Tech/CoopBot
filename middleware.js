import { NextResponse } from 'next/server';
import { verify } from 'jsonwebtoken';

// Routes that should be protected (only accessible to moderators)
const protectedRoutes = [
  '/questions-list',
  '/add-question'
];

// Routes that should redirect to dashboard if already logged in
const authRoutes = [
  '/login-moderator'
];

const JWT_SECRET = process.env.JWT_SECRET || 'une-cle-secrete-tres-tres-longue-pour-la-securite';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Check if the token exists in cookies
  const token = request.cookies.get('moderator_token')?.value;
  
  // Verify if current path is a protected route
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route) || pathname === route
  );
  
  // Verify if current path is an auth route (login)
  const isAuthRoute = authRoutes.some(route => 
    pathname.startsWith(route) || pathname === route
  );
  
  // If it's a protected route and no token exists, redirect to login
  if (isProtectedRoute) {
    if (!token) {
      return NextResponse.redirect(new URL('/login-moderator', request.url));
    }
    
    try {
      // Verify the token
      verify(token, JWT_SECRET);
      return NextResponse.next();
    } catch (error) {
      // If token is invalid, redirect to login
      return NextResponse.redirect(new URL('/login-moderator', request.url));
    }
  }
  
  // If it's an auth route and a valid token exists, redirect to questions list
  if (isAuthRoute && token) {
    try {
      verify(token, JWT_SECRET);
      return NextResponse.redirect(new URL('/questions-list', request.url));
    } catch (error) {
      // If token is invalid, continue to login page
      return NextResponse.next();
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/questions-list/:path*',
    '/add-question/:path*',
    '/login-moderator/:path*'
  ],
};
