import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { findProduct } from "@/lib/products";
import { solutionTabs, type Solution } from "@/lib/solutions";
import { cn } from "@/lib/utils";

const SolutionCard = ({ icon: Icon, title, value, tags, builtIn }: Solution) => {
  const caseStudy = findProduct(builtIn);
  return (
    <li className="surface card-interactive group flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="icon-tile h-10 w-10 rounded-[0.7rem] transition-colors duration-300 group-hover:border-primary/35 group-hover:bg-primary/[0.12]">
          <Icon size={18} aria-hidden />
        </span>
        {caseStudy && (
          <a
            href={`/projects/${caseStudy.slug}`}
            className="inline-flex items-center gap-1 rounded-full border border-success/25 bg-success/[0.07] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-success transition-colors hover:border-success/40 hover:bg-success/[0.14]"
            aria-label={`Built: see the ${caseStudy.name} case study`}
          >
            Built <Check size={12} strokeWidth={3} aria-hidden />
          </a>
        )}
      </div>
      <h4 className="mt-5 text-[15px] font-semibold leading-snug text-foreground sm:text-base">{title}</h4>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{value}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4" aria-label="Tech">
        {tags.map(tag => (
          <li key={tag} className="chip px-2.5 py-0.5 font-mono text-[10px]">
            {tag}
          </li>
        ))}
      </ul>
    </li>
  );
};

const SolutionsSection = () => {
  const [active, setActive] = useState(solutionTabs[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move between tabs, as in the WAI-ARIA tabs pattern.
  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + solutionTabs.length) % solutionTabs.length;
    setActive(solutionTabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="solutions" aria-labelledby="solutions-title" className="section">
      <div className="container-content">
        <SectionHeading
          id="solutions-title"
          label="Solutions"
          title="Solutions I Build"
          lead="AI agents and automation systems for sales, support, operations and HR — built end to end, from idea to deployment."
          className="mb-8 sm:mb-10"
        />

        <div className="max-w-full overflow-x-auto pb-1">
          <div
            role="tablist"
            aria-label="Solution type"
            className="inline-flex rounded-xl border border-white/[0.08] bg-white/[0.03] p-1"
          >
            {solutionTabs.map((tab, i) => {
              const count = tab.groups.reduce((sum, group) => sum + group.items.length, 0);
              return (
                <button
                  key={tab.id}
                  ref={el => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`solutions-tab-${tab.id}`}
                  aria-selected={active === tab.id}
                  aria-controls={`solutions-panel-${tab.id}`}
                  tabIndex={active === tab.id ? 0 : -1}
                  onClick={() => setActive(tab.id)}
                  onKeyDown={e => onKeyDown(e, i)}
                  className={cn(
                    "inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200",
                    active === tab.id
                      ? "bg-primary text-primary-foreground shadow-[0_6px_20px_-10px_hsl(var(--primary)/0.9)]"
                      : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
                  )}
                >
                  {tab.label}
                  <span
                    className={cn(
                      "rounded-md px-1.5 py-0.5 font-mono text-[10px] leading-none",
                      active === tab.id ? "bg-black/10 text-primary-foreground/80" : "bg-white/[0.05] text-muted-foreground",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Both panels are always rendered so the prerendered HTML holds every solution; the inactive one is just hidden. */}
        {solutionTabs.map(tab => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`solutions-panel-${tab.id}`}
            aria-labelledby={`solutions-tab-${tab.id}`}
            hidden={active !== tab.id}
            className="mt-10 space-y-11"
          >
            {tab.groups.map(group => (
              <div key={group.name}>
                <div className="flex items-center gap-3">
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary">{group.name}</h3>
                  <span className="font-mono text-[11px] text-muted-foreground/60">{group.items.length}</span>
                  <span className="h-px flex-1 bg-white/[0.06]" aria-hidden />
                </div>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map(item => (
                    <SolutionCard key={item.title} {...item} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}

        <div className="surface-elevated relative mt-14 flex flex-col gap-5 overflow-hidden p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-primary/10 blur-3xl"
          />
          <div className="relative">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-primary">Custom build</p>
            <p className="mt-2 max-w-xl text-lg font-semibold leading-snug text-foreground sm:text-xl">
              Need something not listed? I build custom AI and automation solutions.
            </p>
          </div>
          <a href="/#contact" className="btn-primary group relative shrink-0">
            Let's talk
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
