import { NextRequest } from "next/server";
import { getMockUserById } from "@/lib/mockData";

// TODO: Implement PATCH endpoint to update user profile
// URL param: userId
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  // TODO: Implement this endpoint
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// GET endpoint to fetch user profile - Returns mock data for now
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  try {
    const params = await context?.params;
    const user = getMockUserById(params.userId);

    return Response.json(user, { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "User not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }
}
