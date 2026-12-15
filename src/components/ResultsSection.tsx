import { ShieldCheck, Sparkles, TrendingUp, ServerCog } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

const stats = [
  { icon: ShieldCheck, value: "40%", label: "Operations reduced", detail: "with automation workflows" },
  { icon: Sparkles, value: "60%", label: "Adoption improved", detail: "with onboarding & automation" },
  { icon: TrendingUp, value: "35%", label: "Engagement growth", detail: "through data-led campaigns" },
  { icon: ServerCog, value: "15+", label: "Automation workflows", detail: "built across products" },
];

const shipped = [
  "100+ leads handled per day",
  "300–500 contacts per campaign",
  "3 hours saved daily at JustHR",
  "50+ SEO listings live on Meesho & Etsy",
];

const ResultsSection = () => (
  <section id="results" aria-labelledby="results-title" className="section section-alt">
    <div className="container-content">
      <SectionHeading
        id="results-title"
        label="Results"
        title="High-impact results, not just polished projects"
        lead="How product thinking and automation combine to free teams, improve adoption, and increase revenue velocity."
      />

      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(s => (
          <StaggerItem key={s.label} className="h-full">
            <div className="surface card-interactive group h-full p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="icon-tile h-10 w-10 rounded-[0.7rem] transition-colors duration-300 group-hover:border-primary/35 group-hover:bg-primary/[0.12]">
                  <s.icon size={19} aria-hidden />
                </span>
              </div>
              <p className="text-gradient mt-6 font-display text-[2.5rem] font-bold leading-none tracking-[-0.04em] tabular-nums">
                {s.value}
              </p>
              <p className="mt-4 text-sm font-semibold text-foreground">{s.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-5">
        <div className="inset-panel flex flex-col gap-5 p-6 sm:p-7 lg:flex-row lg:items-center lg:gap-8">
          <p className="shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary">Shipped impact</p>
          <ul className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {shipped.map(item => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-foreground/90">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  </section>
);

export default ResultsSection;
