import { getAllDrops } from "@/lib/drops";
import { Today } from "@/components/Today";

export default function Page() {
  return <Today drops={getAllDrops()} />;
}
