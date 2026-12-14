import { NextResponse, type NextRequest } from "next/server";
import { OWNER_COOKIE } from "@/lib/owner-cookie";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  if (!request.cookies.get(OWNER_COOKIE)?.value) {
    response.cookies.set(OWNER_COOKIE, crypto.randomUUID(), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
