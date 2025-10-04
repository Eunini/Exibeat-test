import {
  type NextFetchEvent,
  type NextRequest,
  NextResponse,
} from "next/server";

import { Middleware } from "./chain";

export function withPathname(middleware: Middleware) {
  return async (request: NextRequest, event: NextFetchEvent) => {
    // const { pathname } = request.nextUrl
    // if (
    // 	pathname.startsWith('/_next/') ||
    // 	pathname.startsWith('/api/') ||
    // 	pathname.startsWith('/favicon.ico') ||
    // 	pathname.startsWith('/.well-known/')
    // ) {
    // 	return NextResponse.next()
    // }
    // const requestHeaders = new Headers(request.headers)
    // requestHeaders.set('x-next-pathname', pathname)
    // requestHeaders.set('x-next-search', request.nextUrl.search)
    // console.log('With Pathname Middleware', pathname)

    const response = NextResponse.next({
      request: {
        headers: new Headers(),
      },
    });

    // * Call the next middleware
    return middleware(request, event, response);
  };
}
