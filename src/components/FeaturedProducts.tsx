import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { products, secondaryLinks, type Product } from "@/lib/products";
import { external, isFilled } from "@/lib/site";

const ProductShowcase = ({ product }: { product: Product }) => {
  const accent = (alpha = 1) => `hsl(var(${product.accentVar}) / ${alpha})`;
  const label = (text: string) => (
    <h4
      className="flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.2em]"
      style={{ color: accent() }}
    >
      <span className="h-px w-4 bg-current opacity-60" aria-hidden />
      {text}
    </h4>
  );

  return (
    <article
      id={product.id}
      aria-labelledby={`${product.id}-title`}
      className="product-shell scroll-mt-[calc(var(--nav-height)+1rem)] p-5 sm:p-8 lg:p-10"
      style={{ "--glow": `var(${product.accentVar})` } as CSSProperties}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${accent(0.7)}, transparent)` }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 right-[-10rem] h-96 w-[40rem] rounded-full blur-3xl"
        style={{ background: accent(0.12) }}
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
        <Reveal className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="font-display text-sm font-bold tracking-widest"
              style={{ color: accent() }}
            >
              {product.index} <span className="text-muted-foreground/50">/ 03</span>
            </span>
            <span
              className="rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase leading-4 tracking-wider"
              style={{ borderColor: accent(0.28), background: accent(0.08), color: accent() }}
            >
              {product.kind}
            </span>
          </div>

          <h3
            id={`${product.id}-title`}
            className="mt-5 text-[2rem] font-bold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.6rem]"
          >
            {product.name}
          </h3>

          <div className="mt-7">
            {label("Problem")}
            <p className="mt-2.5 leading-relaxed text-muted-foreground">{product.problem}</p>
          </div>

          <div className="mt-5">
            {label("What I built")}
            <p className="mt-2.5 leading-relaxed text-muted-foreground">{product.summary}</p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={product.cta.href}
              {...external}
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-background transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: accent(), boxShadow: `0 12px 32px -14px ${accent(0.9)}` }}
            >
              {product.cta.label}
              <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
            {secondaryLinks(product).map(link => (
              <a key={link.label} href={link.href} {...external} className="btn-outline">
                <link.icon size={16} aria-hidden /> {link.label}
              </a>
            ))}
            <a href={`/projects/${product.slug}`} className="btn-outline group">
              Full case study
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0">
          <div className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-3 rounded-[2rem] opacity-70 blur-2xl"
              style={{ background: `radial-gradient(60% 60% at 50% 45%, ${accent(0.16)}, transparent 75%)` }}
            />
            <div className="relative">{product.mockup}</div>
          </div>
          <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/65">
            Illustrative interface, not a screenshot
          </p>
        </Reveal>
      </div>

      <Reveal className="relative mt-11 border-t border-white/[0.07] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {label("Key features")}
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground/70">
            {product.features.length} capabilities
          </span>
        </div>
        <Stagger className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2 xl:grid-cols-3" gap={0.035}>
          {product.features.map(f => (
            <StaggerItem key={f} className="flex gap-3 text-[13.5px] leading-relaxed text-foreground/90">
              <span
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md"
                style={{ background: accent(0.12), color: accent() }}
              >
                <Check size={12} strokeWidth={3} aria-hidden />
              </span>
              {f}
            </StaggerItem>
          ))}
        </Stagger>
      </Reveal>

      <div className="relative mt-8 grid gap-4 md:grid-cols-2">
        <Reveal className="inset-panel min-w-0 p-5 sm:p-6">
          {label("Tech stack")}
          <ul className="mt-3.5 flex flex-wrap gap-2">
            {product.tech.map(t => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05} className="inset-panel min-w-0 p-5 sm:p-6">
          {label("Results")}
          <ul className="mt-3.5 space-y-2.5">
            {product.results.filter(isFilled).map(r => (
              <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-foreground/90">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent() }} aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {product.details && (
        <details className="group relative mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] transition-colors open:bg-white/[0.03]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-semibold text-foreground transition-colors hover:text-white [&::-webkit-details-marker]:hidden sm:px-6">
            <span>{product.name}, in detail</span>
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] transition-transform duration-200 group-open:rotate-180"
              style={{ color: accent() }}
            >
              <ChevronDown size={15} aria-hidden />
            </span>
          </summary>
          <div className="grid gap-x-10 gap-y-8 border-t border-white/[0.07] px-5 py-6 sm:px-6 lg:grid-cols-2">
            {product.details.map(section => (
              <section key={section.title} className="min-w-0">
                <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em]" style={{ color: accent() }}>
                  {section.title}
                </h4>
                <ul className="mt-3 space-y-2">
                  {section.points.map(point => (
                    <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ background: accent() }} aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </details>
      )}
    </article>
  );
};

const FeaturedProducts = () => (
  <section id="projects" aria-labelledby="projects-title" className="section section-alt">
    <div className="container-content">
      <SectionHeading
        id="projects-title"
        label="Featured products"
        title="Three products, built end to end"
        lead="A multi-tenant WhatsApp automation platform for a manufacturing business, an AI Discord bot with its own management dashboard, and a 10-language e-commerce store for retail and wholesale buyers."
      />
      <div className="space-y-8 sm:space-y-12">
        {products.map(p => (
          <ProductShowcase key={p.id} product={p} />
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedProducts;
