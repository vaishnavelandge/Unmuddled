import Link from "next/link";
import { CATEGORIES, priceLabel, type ToolSummary } from "@/lib/tool-schema";
import { ToolLogo } from "./ToolLogo";
import { NewBadge } from "./NewBadge";
import { PickBadge } from "./PickBadge";
import { ArrowOut, TryLink } from "./TryLink";

export function ToolCard({ tool }: { tool: ToolSummary }) {
  return (
    <article className="card lift-within flex w-full flex-col p-3.5 lg:p-4 xl:p-5">
      <div className="flex items-center gap-3">
        <ToolLogo id={tool.id} name={tool.name} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className="display text-[20px] leading-none">{tool.name}</h3>
            <PickBadge pick={tool.pick} />
            <NewBadge addedOn={tool.added_on} />
            {tool.deep && (
              <span className="rounded-full bg-soft px-2 py-0.5 font-mono text-[10px] font-bold tracking-[.06em] text-accent-text uppercase">Deep guide</span>
            )}
          </div>
          <p className="mt-1 font-mono text-[11px] tracking-[.04em] text-muted uppercase">
            {CATEGORIES[tool.category]} · {priceLabel(tool.price)}
          </p>
        </div>
      </div>
      <p className="mt-2.5 mb-3 flex-1 text-[15px] leading-snug lg:mt-3.5 lg:mb-4">{tool.one_liner}</p>
      <div className="flex gap-2">
        <Link href={`/tools/${tool.id}/`} className="btn-secondary flex-1 !px-3 whitespace-nowrap !normal-case !tracking-normal !font-sans !text-[14px] !font-bold">
          Explain it to me
        </Link>
        <TryLink url={tool.url} className="btn-primary !min-h-11 flex-1 gap-1.5 !px-3 whitespace-nowrap !text-[15px]">
          Try it <ArrowOut />
        </TryLink>
      </div>
    </article>
  );
}
