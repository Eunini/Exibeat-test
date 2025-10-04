import { buildQuery } from "@/utils/query";
import { Route } from "@/utils/routes";
import { getToken } from "next-auth/jwt";
import { NextFetchEvent, NextRequest, NextResponse } from "next/server";

import { Middleware } from "./chain";

const nonProtectedPages = [Route.HOME, Route.TERMS_AND_CONDITIONS];

// Treat dynamic reset password routes like "/reset-password/[token]" as non-protected
const isNonProtectedPathname = (pathname: string): boolean => {
  if (pathname.startsWith("/reset-password")) return true;
  return nonProtectedPages.includes(pathname as Route);
};

const isOnboardingAuthRoute = (pathname: string): boolean => {
  return (
    pathname.startsWith("/onboarding/auth/") ||
    pathname.startsWith("/onboarding/complete-profile")
  );
};

// const authorizePages = [Route.LOGIN, Route.SIGNUP, Route.CALLBACK_VERIFY_EMAIL]

export function withAuth(middleware: Middleware) {
  return async (
    request: NextRequest,
    event: NextFetchEvent,
    response: NextResponse
  ) => {
    // if (token && token.user?.profileCompleted && authorizePages.includes(pathname as Route)) {
    // 	const url = request.nextUrl.clone()
    // 	url.pathname = Route.PROFILE
    // 	return NextResponse.redirect(url)
    // }

    return middleware(request, event, response);
  };
}
