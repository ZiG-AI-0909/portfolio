import type { LucideIcon } from "lucide-react";
import { Bot, Cloud, Database, Layout, Store, Workflow } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { skillGroups } from "@/lib/skills";

const icons: Record<string, LucideIcon> = {
  "AI & LLMs": Bot,
  "Automation & Integrations": Workflow,
  Backend: Database,
  Frontend: Layout,
  "Cloud & Delivery": Cloud,
  "Growth & Commerce": Store,
};

const SkillGroup = ({ label, items }: { label: string; items: string[] }) => {
  const Icon = icons[label];
  return (
    <div className="surface card-interactive group h-full p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-3 text-sm font-semibold tracking-wide text-foreground">
          <span className="icon-tile h-9 w-9 rounded-[0.65rem] transition-colors duration-300 group-hover:border-primary/35 group-hover:bg-primary/[0.12]">
            <Icon size={16} aria-hidden />
          </span>
          {label}
        </h3>
        <span className="font-mono text-[10.5px] text-muted-foreground/60">{String(items.length).padStart(2, "0")}</span>
      </div>
      <ul className="mt-5 flex flex-wrap gap-2">
        {items.map(item => (
          <li key={item} className="chip text-foreground/85">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

const TechStackSection = () => (
  <section id="skills" aria-labelledby="skills-title" className="section">
    <div className="container-content">
      <SectionHeading
        id="skills-title"
        label="Skills"
        title="Tools I ship with"
        lead="A practical stack for building AI products, connecting APIs and deploying reliable systems."
      />
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(g => (
          <StaggerItem key={g.label} className="h-full">
            <SkillGroup {...g} />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);

export default TechStackSection;
