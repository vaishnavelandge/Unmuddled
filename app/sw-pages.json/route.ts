import { getAllTools } from "@/lib/tools";

export const dynamic = "force-static";

/** Every tool page (guides live on them), so the service worker can save them all for offline use. */
export function GET() {
  return Response.json(getAllTools().map((t) => `/tools/${t.id}/`));
}
