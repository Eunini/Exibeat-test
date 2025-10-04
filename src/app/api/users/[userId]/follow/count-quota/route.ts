import { NextRequest, NextResponse } from "next/server";
import { getMockUserById } from "@/lib/mockData";

// GET endpoint to fetch follower/following counts - Returns mock data for now
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await context.params;
    const user = getMockUserById(userId);

    return NextResponse.json({
      followers: user?.followersCount || 0,
      following: user?.followingCount || 0,
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
