import { getAllTools } from "@/lib/tools";

export const dynamic = "force-static";

/** Every tool and lesson page, so the service worker can save them all for offline use. */
export function GET() {
  const pages = getAllTools().flatMap((t) => [
    `/tools/${t.id}/`,
    ...[...t.basic, ...t.advanced].filter((f) => f.lesson).map((f) => `/tools/${t.id}/${f.id}/`),
  ]);
  return Response.json(pages);
}
