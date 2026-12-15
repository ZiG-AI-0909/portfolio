import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  className?: string;
}

const SectionHeading = ({ label, title, lead, id, className }: SectionHeadingProps) => (
  <Reveal className={cn("mb-10 max-w-3xl sm:mb-14", className)}>
    <span className="section-label">{label}</span>
    <h2
      id={id}
      className="mt-4 text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[2.5rem] lg:text-[3rem]"
    >
      {title}
    </h2>
    {lead && <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p>}
  </Reveal>
);

export default SectionHeading;
