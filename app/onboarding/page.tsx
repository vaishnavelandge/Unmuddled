import type { Metadata } from "next";
import { Onboarding } from "@/components/Onboarding";

export const metadata: Metadata = { title: "Make it yours" };

export default function Page() {
  return <Onboarding />;
}
