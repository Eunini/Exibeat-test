import { NextRequest, NextResponse } from "next/server";

// TODO: Implement POST endpoint to follow a user
// URL param: userId (user to follow)
export async function POST(
  req: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  // TODO: Implement this endpoint
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// TODO: Implement DELETE endpoint to unfollow a user
// URL param: userId (user to unfollow)
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  // TODO: Implement this endpoint
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// TODO: Implement GET endpoint to fetch followers or following list
// URL params: userId, type (followers/following), page, limit, onlyDj
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  // TODO: Implement this endpoint
  return NextResponse.json({
    data: [],
    pagination: {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 0,
      hasNextPage: false,
    },
  });
}
