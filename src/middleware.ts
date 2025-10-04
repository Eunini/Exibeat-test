import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Fully disabled middleware
export default function middleware(_req: NextRequest) {
  return NextResponse.next();
}

// No matchers => middleware will not run for any route
export const config = {
  matcher: [] as string[],
};
