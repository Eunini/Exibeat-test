import { Route } from "@/utils/routes";
import { getToken } from "next-auth/jwt";
import { NextFetchEvent, NextRequest, NextResponse } from "next/server";

import { Middleware } from "./chain";

// function normalizeExpiryToMs(value?: number | null) {
//   if (typeof value !== 'number') return null;
//   // convert to ms
//   if (value < 1e12) return value * 1000;
//   return value;
// }

export function withHomeRedirect(middleware: Middleware) {
  return async (
    request: NextRequest,
    event: NextFetchEvent,
    response: NextResponse
  ) => {
    const { pathname } = request.nextUrl;

    if (pathname !== Route.HOME) {
      return middleware(request, event, response);
    }

    const token = await getToken({ req: request });

    //: no token at all ---
    if (!token) {
      // const cookieNames = request.cookies.getAll().map(c => c.name);
      // const hasNextAuthCookie = cookieNames.some(n => n.includes('next-auth') || n.includes('__Secure-next-auth'));

      // If a next-auth session cookie exists but token can't be decoded
      // if (hasNextAuthCookie) {
      //   const url = request.nextUrl.clone();
      //   url.pathname = Route.LOGIN;
      //   url.search = '';
      //   return NextResponse.redirect(url);
      // }

      return NextResponse.next();
    }

    //profile incomplete

    // const tokensPair = (token as any)?.tokensPair as
    //   | { accessToken?: string; expiresIn?: number }
    //   | undefined;

    // if (tokensPair?.accessToken && typeof tokensPair.expiresIn === 'number') {
    //   const expiresMs = normalizeExpiryToMs(tokensPair.expiresIn);
    //   const url = request.nextUrl.clone();
    //   url.pathname = expiresMs && Date.now() < expiresMs ? Route.PROFILE : Route.LOGIN;
    //   url.search = '';
    //   return NextResponse.redirect(url);
    // }

    // no expiry info
    const url = request.nextUrl.clone();
    // url.pathname = Route.LOGIN
    url.pathname = Route.PROFILE;
    url.search = "";
    return NextResponse.redirect(url);
  };
}
