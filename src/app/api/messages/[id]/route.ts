import { NextRequest } from "next/server";

// TODO: Implement PATCH endpoint to mark a specific message as read
// URL param: id (message ID)
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  // TODO: Implement this endpoint
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
