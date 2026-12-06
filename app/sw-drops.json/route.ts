// A tiny static list the service worker reads to pre-cache the most recent Drops.
import { getAllDrops } from "@/lib/drops";

export const dynamic = "force-static";

export function GET() {
  return Response.json(getAllDrops().map((d) => ({ number: d.number, publish_date: d.publish_date })));
}
