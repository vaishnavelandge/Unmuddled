import { getAllDrops } from "@/lib/drops";
import { Home } from "@/components/Home";
import { PageShell } from "@/components/SiteHeader";

export default function Page() {
  return (
    <PageShell>
      <Home drops={getAllDrops()} />
    </PageShell>
  );
}
