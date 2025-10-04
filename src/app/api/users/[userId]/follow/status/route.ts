import { NextRequest, NextResponse } from "next/server";

// TODO: Implement GET endpoint to check if current user is following a specific user
// URL param: userId
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  // TODO: Implement this endpoint
  return NextResponse.json({
    following: false,
  });
}
