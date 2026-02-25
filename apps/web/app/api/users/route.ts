export const runtime = "nodejs";

export async function GET() {
  console.log("HIT /api/users");
  return Response.json({ ok: true });
}