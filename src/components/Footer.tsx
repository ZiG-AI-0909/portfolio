import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { products } from "@/lib/products";
import { contact, external, navLinks } from "@/lib/site";

const linkClass = "inline-flex items-center text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground";

const Footer = () => (
  <footer className="relative border-t border-white/[0.07] bg-surface-1/60">
    <div className="container-content grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1.1fr_0.8fr] lg:gap-8 lg:py-16">
      <div>
        <a href="/" className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-foreground">
          <span className="logo-mark">
            <img src="/logo.png" alt="" width={28} height={28} loading="lazy" className="h-7 w-7 rounded-md" />
          </span>
          Bhavesh Kumar Tiwari
        </a>
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
          AI applications, assistants and business automation. Built in Bengaluru, India.
        </p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-success/25 bg-success/[0.06] px-3 py-1.5 text-xs text-foreground/90">
          <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden />
          Available to join immediately
        </p>
      </div>

      <nav aria-label="Footer">
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-foreground/80">Navigate</p>
        <ul className="mt-4 space-y-2.5">
          {navLinks.map(l => (
            <li key={l.id}>
              <a href={`/#${l.id}`} className={linkClass}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-foreground/80">Products</p>
        <ul className="mt-4 space-y-2.5">
          {products.map(p => (
            <li key={p.slug}>
              <a href={`/projects/${p.slug}`} className={linkClass}>
                {p.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-foreground/80">Connect</p>
        <ul className="mt-4 space-y-2.5">
          <li>
            <a href={contact.linkedin} {...external} className={`${linkClass} gap-2`}>
              <Linkedin size={14} aria-hidden /> LinkedIn
            </a>
          </li>
          <li>
            <a href={contact.github} {...external} className={`${linkClass} gap-2`}>
              <Github size={14} aria-hidden /> GitHub
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className={`${linkClass} gap-2`}>
              <Mail size={14} aria-hidden /> Email
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-white/[0.06]">
      <div className="container-content flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Bhavesh Kumar Tiwari
        </p>
        <div className="flex items-center gap-5">
          <p className="hidden font-mono text-[11px] text-muted-foreground/70 sm:block">React · TypeScript · Tailwind CSS</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp size={13} className="transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
