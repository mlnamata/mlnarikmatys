import { STACK_GROUPS } from "@/lib/content";

/** "Next.js — App Router, RSC" → the tool in bold, what it is used for after it. */
function split(value: string) {
  const [tool, ...rest] = value.split(" — ");
  return rest.length ? { tool, detail: rest.join(" — ") } : { tool: "", detail: value };
}

export default function StackTable({ className = "" }: { className?: string }) {
  return (
    <div className={`space-y-16 ${className}`}>
      {STACK_GROUPS.map((group) => (
        <div key={group.id} className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <h3 className="display text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.15]">{group.title}</h3>
            <p className="soft mt-3 max-w-[36ch] leading-relaxed">{group.note}</p>
          </div>
          <dl>
            {group.items.map((item) => {
              const { tool, detail } = split(item.v);
              return (
                <div
                  key={item.k}
                  className="rule grid gap-x-8 gap-y-0.5 border-t py-3.5 last:border-b sm:grid-cols-[8rem_minmax(0,1fr)]"
                >
                  <dt className="soft">{item.k}</dt>
                  <dd className="leading-relaxed">
                    {tool ? <strong className="font-semibold">{tool}</strong> : null}
                    <span className={tool ? "soft ml-3" : ""}>{detail}</span>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      ))}
    </div>
  );
}
