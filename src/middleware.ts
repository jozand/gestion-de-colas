import { NextResponse } from "next/server";
import { verifyJWT } from "@/lib/auth";

export function middleware(req: Request) {
  const url = new URL(req.url);
  const token = req.headers.get("authorization")?.replace("Bearer ", "");

  // Rutas públicas
  if (url.pathname.startsWith("/login")) return NextResponse.next();

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    verifyJWT(token);
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/ventanilla/:path*", "/admin/:path*"],
};
