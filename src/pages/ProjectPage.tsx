import type { CSSProperties, ReactNode } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import AnimatedBackground from "@/components/background/AnimatedBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { findProduct, secondaryLinks } from "@/lib/products";
import { contact, external, isFilled, profile } from "@/lib/site";
import NotFound from "./NotFound";

/** Full case study for one featured product, at /projects/{slug}. */
const ProjectPage = () => {
  const product = findProduct(useParams().slug);
  if (!product) return <NotFound />;

  const accent = (alpha = 1) => `hsl(var(${product.accentVar}) / ${alpha})`;
  const bullet = <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent() }} aria-hidden />;
  const block = (id: string, index: string, title: string, children: ReactNode, className = "") => (
    <section aria-labelledby={id} className={`mt-14 sm:mt-20 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] font-medium tracking-widest text-primary">{index}</span>
        <span className="h-px w-6 bg-white/15" aria-hidden />
        <h2 id={id} className="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-[1.75rem]">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );

  return (
    <div className="min-h-screen overflow-x-clip">
      <AnimatedBackground />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="relative z-10 pt-[var(--nav-height)]">
        <article
          aria-labelledby="project-title"
          className="container-content py-10 sm:py-16"
          style={{ "--glow": `var(${product.accentVar})` } as CSSProperties}
        >
          <a
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-white/20 hover:text-foreground"
          >
            <ArrowLeft size={14} aria-hidden /> All projects
          </a>

          <header className="mt-7 grid items-center gap-10 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-14">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-sm font-bold tracking-widest text-primary">{product.index} / 03</span>
                <span
                  className="inline-block rounded-full border px-3 py-1 font-mono text-[10.5px] leading-4 uppercase tracking-wider"
                  style={{ borderColor: accent(0.28), background: accent(0.08), color: accent() }}
                >
                  {product.kind}
                </span>
              </div>
              <h1
                id="project-title"
                className="mt-5 text-[2.5rem] font-bold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[3.5rem]"
              >
                {product.name}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{product.overview}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={product.cta.href}
                  {...external}
                  className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-background transition-all duration-200 hover:-translate-y-0.5"
                  style={{ background: accent(), boxShadow: `0 12px 34px -14px ${accent(0.9)}` }}
                >
                  {product.cta.label}
                  <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </a>
                {secondaryLinks(product).map(link => (
                  <a key={link.label} href={link.href} {...external} className="btn-outline">
                    <link.icon size={16} aria-hidden /> {link.label}
                  </a>
                ))}
              </div>

              <dl className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/[0.07] pt-6">
                {[
                  { label: "Role", value: "Solo builder" },
                  { label: "Stack", value: `${product.tech.length} tools` },
                  { label: "Status", value: "Live" },
                ].map(fact => (
                  <div key={fact.label} className="flex flex-col-reverse">
                    <dt className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{fact.label}</dt>
                    <dd className="text-sm font-semibold text-foreground sm:text-base">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <figure className="min-w-0">
              <div className="relative">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-4 rounded-[2rem] opacity-70 blur-3xl"
                  style={{ background: `radial-gradient(60% 60% at 50% 45%, ${accent(0.16)}, transparent 75%)` }}
                />
                <div className="relative">{product.mockup}</div>
              </div>
              <figcaption className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/65">
                Illustrative interface, not a screenshot
              </figcaption>
            </figure>
          </header>

          {block(
            "problem-title",
            "01",
            "The problem",
            <div className="surface relative mt-6 max-w-4xl overflow-hidden p-6 sm:p-8">
              <span className="absolute inset-y-0 left-0 w-[3px]" style={{ background: accent(0.8) }} aria-hidden />
              <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">{product.problem}</p>
            </div>,
          )}

          {block(
            "built-title",
            "02",
            "What I built",
            <>
              <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">{product.summary}</p>
              <ul className="surface mt-6 grid gap-x-8 gap-y-4 p-6 sm:p-8 lg:grid-cols-2">
                {product.features.map(f => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md"
                      style={{ background: accent(0.12), color: accent() }}
                    >
                      <Check size={12} strokeWidth={3} aria-hidden />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </>,
          )}

          <div className="mt-14 grid gap-5 sm:mt-20 lg:grid-cols-[1.15fr_0.85fr]">
            <section aria-labelledby="results-title" className="surface p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-medium tracking-widest text-primary">03</span>
                <span className="h-px w-6 bg-white/15" aria-hidden />
                <h2 id="results-title" className="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-[1.75rem]">
                  Results and impact
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {product.results.filter(isFilled).map(r => (
                  <li key={r} className="flex gap-3 leading-relaxed text-foreground/90">
                    {bullet}
                    {r}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="tech-title" className="surface p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-medium tracking-widest text-primary">04</span>
                <span className="h-px w-6 bg-white/15" aria-hidden />
                <h2 id="tech-title" className="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-[1.75rem]">
                  Tech stack
                </h2>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {product.tech.map(t => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {product.details &&
            block(
              "details-title",
              "05",
              "In detail",
              <div className="mt-6 grid gap-5 lg:grid-cols-2">
                {product.details.map(section => (
                  <section key={section.title} className="surface min-w-0 p-6 sm:p-7">
                    <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em]" style={{ color: accent() }}>
                      {section.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {section.points.map(point => (
                        <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                          {bullet}
                          {point}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>,
            )}

          <section
            aria-labelledby="hire-title"
            className="surface-elevated relative mt-14 overflow-hidden p-6 sm:mt-20 sm:p-9"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-28 h-64 w-64 rounded-full blur-3xl"
              style={{ background: accent(0.14) }}
            />
            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em]" style={{ color: accent() }}>
                  Work with me
                </p>
                <h2 id="hire-title" className="mt-3 text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
                  Need something like this built?
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  I'm {profile.name}, an AI automation engineer in {profile.city}, {profile.country}, open to full-time,
                  freelance and remote roles. Email me at{" "}
                  <a href={`mailto:${contact.email}`} className="text-primary underline-offset-4 hover:underline">
                    {contact.email}
                  </a>
                  .
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <a href={contact.hireMeGmail} {...external} className="btn-primary group">
                  Let's work together
                  <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </a>
                <a href={contact.resume} download className="btn-outline">
                  Download Resume
                </a>
              </div>
            </div>
            <div className="relative mt-8 border-t border-white/[0.07] pt-6">
              <a
                href="/#projects"
                className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden />
                Back to all projects
              </a>
            </div>
          </section>
        </article>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

export default ProjectPage;
