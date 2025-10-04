// TODO: Implement GET endpoint to fetch available genres/categories
export async function GET() {
  // TODO: Implement this endpoint
  // For now returning empty object
  return new Response(JSON.stringify({}), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
