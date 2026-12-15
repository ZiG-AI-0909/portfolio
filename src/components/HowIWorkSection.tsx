import SectionHeading from "@/components/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const steps = [
  {
    title: "Understand the manual bottleneck",
    desc: "Find the workflow eating hours — lead handling, outreach, support or reporting — and map the before-state with real numbers.",
  },
  {
    title: "Design the architecture",
    desc: "Pick the right stack for the job and scope the MVP to the highest-ROI path first.",
  },
  {
    title: "Build & integrate",
    desc: "Connect the APIs and handle the edge cases. Reliability first — a bot handling 100+ messages a day can't drop conversations.",
  },
  {
    title: "Deploy & verify",
    desc: "Ship to production, watch the first 48 hours closely, fix friction, and document it so the team can run it alone.",
  },
  {
    title: "Measure & iterate",
    desc: "Track hours saved, response time, routing speed and reach, then use weekly analytics to find the next bottleneck.",
  },
];

const principles = [
  { label: "Automation > Repetition", desc: "If a human does the same thing 50 times a day, it should be a system." },
  { label: "Shipped > Perfect", desc: "A working bot handling 100 leads beats a perfect one still in development." },
  { label: "Metrics anchor decisions", desc: "Every build starts with a before-state number and ends with an after-state one." },
];

const HowIWorkSection = () => (
  <section id="process" aria-labelledby="process-title" className="section section-alt">
    <div className="container-content grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
      <div className="lg:sticky lg:top-28">
        <SectionHeading
          id="process-title"
          label="How I work"
          title="From manual workflow to shipped automation"
          lead="Every project follows the same loop: find the bottleneck, build the system, ship it, measure the impact."
          className="mb-8 sm:mb-9"
        />
        <Stagger className="space-y-3">
          {principles.map(p => (
            <StaggerItem
              key={p.label}
              className="inset-panel relative overflow-hidden px-5 py-4"
            >
              <span className="absolute inset-y-0 left-0 w-[2px] bg-accent/70" aria-hidden />
              <p className="text-sm font-semibold text-foreground">{p.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <Stagger className="grid gap-4" gap={0.07}>
        {steps.map((s, i) => (
          <StaggerItem key={s.title}>
            <div className="surface card-interactive group flex gap-4 p-5 sm:gap-6 sm:p-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/[0.07] font-mono text-xs font-medium text-primary transition-colors duration-300 group-hover:border-primary/45 group-hover:bg-primary/[0.12]">
                0{i + 1}
              </span>
              <div className="min-w-0 pt-0.5">
                <h3 className="text-base font-semibold leading-snug text-foreground sm:text-lg">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">{s.desc}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);

export default HowIWorkSection;
