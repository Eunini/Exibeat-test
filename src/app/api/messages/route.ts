import { NextRequest } from "next/server";

// TODO: Implement GET endpoint to fetch all conversations for the current user
// This should return a list of conversations with:
// - participants
// - last message
// - unread count
export async function GET(req: NextRequest) {
  // TODO: Implement this endpoint
  return new Response(JSON.stringify({ conversations: [] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// TODO: Implement POST endpoint to send a new message
// Expected body: { receiverId, text, senderRole?, receiverRole? }
export async function POST(req: NextRequest) {
  // TODO: Implement this endpoint
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
