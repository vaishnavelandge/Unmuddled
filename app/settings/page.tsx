import type { Metadata } from "next";
import { PageShell } from "@/components/SiteHeader";
import { Settings } from "@/components/Settings";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
  return (
    <PageShell>
      <h1 className="font-display text-[36px] font-semibold md:text-[56px]">Settings</h1>
      <p className="mt-1 mb-8 max-w-[60ch] text-muted">
        These answers decide which version of each Drop you see. They&rsquo;re stored on this device only.
      </p>
      <Settings />
    </PageShell>
  );
}
