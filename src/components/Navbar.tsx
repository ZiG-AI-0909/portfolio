import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, Mail } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { contact, external, navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState<string | undefined>(ids[0]);

  useEffect(() => {
    let frame = 0;
    // The active section is the last one whose top has passed a line 35% down the viewport.
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      // Pages without these sections (the project pages) highlight nothing.
      let current = document.getElementById(ids[0]) ? ids[0] : undefined;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);

  return active;
};

const sectionIds = navLinks.map(l => l.id);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-[background-color,border-color,box-shadow] duration-300",
          open
            ? "border-b border-white/[0.07] bg-background/[0.98] shadow-[0_16px_48px_-32px_rgba(0,0,0,0.95)] backdrop-blur-xl"
            : scrolled
              ? "border-b border-white/[0.07] bg-background/85 shadow-[0_16px_48px_-32px_rgba(0,0,0,0.95)] backdrop-blur-xl"
              : "border-b border-transparent bg-gradient-to-b from-background/70 to-transparent",
        )}
      >
        <nav aria-label="Primary" className="container-content flex h-[var(--nav-height)] items-center justify-between gap-4">
          <a
            href="/"
            className="group flex items-center gap-2.5 rounded-lg font-display text-lg font-bold tracking-tight text-foreground"
          >
            <span className="logo-mark">
              <img src="/logo.png" alt="" width={28} height={28} className="h-7 w-7 rounded-md" />
            </span>
            Bhavesh<span className="text-primary transition-transform duration-300 group-hover:translate-x-0.5">.</span>
          </a>

          <ul className="hidden items-center gap-0.5 rounded-full border border-white/[0.06] bg-white/[0.025] p-1 md:flex">
            {navLinks.map(l => (
              <li key={l.id}>
                <a
                  href={`/#${l.id}`}
                  aria-current={active === l.id ? "location" : undefined}
                  className={cn(
                    "relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 lg:px-4",
                    active === l.id ? "bg-white/[0.07] text-foreground" : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
                  )}
                >
                  {l.label}
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-4 -bottom-px h-px rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <a href={contact.hireMeGmail} {...external} className="btn-primary hidden px-4 py-2 lg:inline-flex">
            Let's work together <ArrowUpRight size={15} aria-hidden />
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-foreground transition-colors hover:border-white/20 hover:bg-white/[0.06] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              ref={menuRef}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="max-h-[calc(100svh-var(--nav-height))] overflow-y-auto border-t border-white/[0.06] md:hidden"
            >
              <div className="container-content py-5">
                <ul className="flex flex-col gap-1">
                  {navLinks.map(l => (
                    <li key={l.id}>
                      <a
                        href={`/#${l.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={active === l.id ? "location" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                          active === l.id ? "bg-white/[0.06] text-foreground" : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
                        )}
                      >
                        {l.label}
                        {active === l.id && <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 border-t border-white/[0.06] pt-4">
                  <a
                    href={contact.hireMeGmail}
                    {...external}
                    onClick={() => setOpen(false)}
                    className="btn-primary w-full"
                  >
                    Let's work together <ArrowUpRight size={15} aria-hidden />
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    onClick={() => setOpen(false)}
                    className="mt-3 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Mail size={14} aria-hidden /> {contact.email}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
