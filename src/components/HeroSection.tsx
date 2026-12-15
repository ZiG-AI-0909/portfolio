import { ArrowRight, Download, MapPin } from "lucide-react";
import { contact, profile } from "@/lib/site";

const focusAreas = ["AI agents & chatbots", "WhatsApp & Discord assistants", "Business automation"];

const featuredLinks = [
  { href: "#sudarshan", label: "Sudarshan AI", index: "01", accent: "sud" },
  { href: "#zigbot", label: "ZiGBoT AI", index: "02", accent: "zig" },
  { href: "#bangles", label: "Bangle Store", index: "03", accent: "kbs" },
];

// The hero is the first thing on screen, so it renders fully visible: no entrance animation can hide its text.
const HeroSection = () => (
  <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-[var(--nav-height)]">
    <div className="container-content grid min-h-[calc(100svh-var(--nav-height))] items-center gap-14 py-16 lg:grid-cols-[minmax(0,1.18fr)_minmax(340px,0.82fr)] lg:gap-16 lg:py-24">
      <div className="min-w-0">
        <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-success/25 bg-success/[0.07] px-3.5 py-1.5 text-[13px] text-foreground sm:rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          <strong className="font-semibold">Open to work</strong>
          <span aria-hidden className="text-muted-foreground">·</span>
          <span>{profile.workTypes.join(" / ")}</span>
          <span aria-hidden className="text-muted-foreground">·</span>
          <span className="inline-flex items-center gap-1">
            <MapPin size={13} aria-hidden /> {profile.city}, {profile.country}
          </span>
        </p>

        <h1
          id="hero-title"
          className="mt-7 text-[clamp(2.5rem,5.8vw,5rem)] font-bold leading-[0.98] tracking-[-0.045em] text-foreground"
        >
          <span className="block">Bhavesh Kumar</span> <span className="block">Tiwari</span>
        </h1>
        <p className="mt-5 max-w-2xl text-xl font-semibold leading-snug tracking-[-0.01em] text-foreground sm:text-2xl lg:text-[1.75rem]">
          <span className="text-gradient">{profile.jobTitle}</span>
          <span className="text-muted-foreground"> — </span>
          {profile.headline}
        </p>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          I design and ship AI-powered applications, chatbots and automation workflows that turn slow manual processes into
          simple, reliable systems.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="#projects" className="btn-primary group">
            View Projects <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </a>
          <a href={contact.resume} download className="btn-outline">
            <Download size={16} aria-hidden /> Download Resume
          </a>
        </div>
      </div>

      <aside aria-label="Profile" className="surface-elevated relative mx-auto w-full max-w-md p-6 sm:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="relative flex items-center gap-4">
          <div className="relative h-20 w-20 shrink-0 rounded-2xl bg-gradient-to-br from-primary to-accent p-px shadow-lg shadow-primary/10">
            <img
              src="/User.jpeg"
              alt="Portrait of Bhavesh Kumar Tiwari"
              width={80}
              height={80}
              className="h-full w-full rounded-2xl object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Profile</p>
            <p className="mt-1 font-display text-lg font-bold leading-tight text-foreground sm:text-xl">
              Bhavesh Kumar Tiwari
            </p>
            <p className="mt-1 text-sm leading-snug text-muted-foreground">
              {profile.jobTitle} · {profile.city}, {profile.country}
            </p>
          </div>
        </div>

        <ul className="relative mt-6 space-y-2.5 border-t border-white/[0.07] pt-6">
          {focusAreas.map(area => (
            <li key={area} className="flex items-center gap-3 text-sm text-foreground/90">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
              {area}
            </li>
          ))}
        </ul>

        <div className="relative mt-6 border-t border-white/[0.07] pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Featured products</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {featuredLinks.map(item => (
              <a
                key={item.href}
                href={item.href}
                className="group rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <span
                  className="block font-mono text-[10px] tracking-widest"
                  style={{ color: `hsl(var(--${item.accent}))` }}
                >
                  {item.index}
                </span>
                <span className="mt-0.5 block text-xs font-medium leading-tight text-foreground">{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </aside>
    </div>
  </section>
);

export default HeroSection;
