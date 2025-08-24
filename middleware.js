import { NextResponse } from "next/server";
import allUrl from "@settings/allUrl.json";
export default function middleware(req) {
  const token = req.cookies.get("BToken");
  const url = req.nextUrl.clone();

  if (!token) {
    // return NextResponse.redirect(allUrl.UnAuthorizationRedirectUr);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/orders/:path*",
    "/products/:path*",
    "/reports/:path*",
    "/marketing/:path*",
    "/settings/:path*",
  ],
};
