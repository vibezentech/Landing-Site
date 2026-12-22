import { useMotionValueEvent, useScroll } from "motion/react-sync";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/content";
import { cn } from "@/utils/cn";
import { ButtonLink } from "./Button";
import { WhatsAppIcon } from "./Icons";
import { Logo } from "./Logo";

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 16);
  });
  useEffect(() => {
    setScrolled(window.scrollY > 16);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    root.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "text-ink [--focus:var(--color-cobalt)]"
          : "text-white [--focus:var(--color-mint)]",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-[var(--nav-h)] bg-gradient-to-b from-navy/60 to-transparent transition-opacity duration-300",
          scrolled ? "opacity-0" : "opacity-100",
        )}
      />
      <div
        className={cn(
          "relative mx-auto w-full px-[var(--gutter)] transition-[max-width] duration-300 ease-out",
          scrolled
            ? "max-w-[calc(62rem_+_2_*_var(--gutter))]"
            : "max-w-[calc(78rem_+_2_*_var(--gutter))]",
        )}
      >
        <div
          className={cn(
            "relative mt-4 flex h-16 items-center justify-between gap-2 rounded-full border pr-2.5 transition-[padding,background-color,border-color,box-shadow] duration-300 sm:gap-4",
            scrolled
              ? "border-white/60 bg-gradient-to-b from-white/85 to-white/65 pl-5 shadow-[0_16px_40px_-16px_rgba(12,25,52,0.45)] backdrop-blur-xl sm:pl-6"
              : "border-transparent bg-transparent pl-0",
          )}
        >
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="rounded-sm"
            aria-label={`${site.name}, back to top`}
          >
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-link py-2 text-[0.98rem] font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <ButtonLink
              href="#contact"
              tone={scrolled ? "cobalt" : "mint"}
              className="hidden min-h-11 shrink-0 px-5 py-2 text-[0.95rem] whitespace-nowrap lg:inline-flex"
              onClick={() => setOpen(false)}
            >
              Let's talk
            </ButtonLink>
            <button
              type="button"
              className="-mr-1 grid size-11 place-items-center rounded-md lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span aria-hidden="true" className="relative block h-4 w-6">
                <span
                  className={cn(
                    "absolute inset-x-0 top-0 h-[2px] rounded-full bg-current transition-[transform,opacity] duration-300",
                    open && "translate-y-[7px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-current transition-[transform,opacity] duration-300",
                    open && "scale-x-0 opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-current transition-[transform,opacity] duration-300",
                    open && "-translate-y-[7px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        hidden={!open}
        className="mx-[var(--gutter)] mt-2 h-[calc(100dvh-var(--nav-h)-1rem)] overflow-y-auto overscroll-contain rounded-3xl border border-white/60 bg-white/95 text-ink shadow-[0_24px_60px_-24px_rgba(12,25,52,0.5)] backdrop-blur-xl lg:hidden"
      >
        <div className="flex min-h-full flex-col justify-between gap-10 px-5 pt-6 pb-10">
          <div>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-ink/15">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-5 font-display text-[1.45rem] leading-tight tracking-[-0.025em]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ButtonLink
              href="#contact"
              tone="cobalt"
              className="mt-8 w-full"
              onClick={() => setOpen(false)}
            >
              Let's talk
            </ButtonLink>
          </div>
          <div className="grid gap-2 text-lg">
            <a
              href={site.phoneHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex w-fit items-center gap-2 font-semibold"
            >
              <WhatsAppIcon className="size-[1.1em] shrink-0" />
              {site.phone}
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-link w-fit break-all"
            >
              {site.email}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
