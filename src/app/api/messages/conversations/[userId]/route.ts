import { NextRequest } from "next/server";

// TODO: Implement GET endpoint to fetch all messages in a conversation with a specific user
// URL param: userId (the other user's ID)
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  // TODO: Implement this endpoint
  return new Response(JSON.stringify({ messages: [] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// TODO: Implement PATCH endpoint to mark all messages in a conversation as read
// URL param: userId (the other user's ID)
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
