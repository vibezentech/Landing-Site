import type { CSSProperties } from "react";
import { navLinks, site } from "@/data/content";
import {
  ArrowUpRight,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./Icons";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-midnight text-white [--focus:var(--color-mint)]">
      <div className="wrap">
        <div className="grid gap-x-16 gap-y-10 border-t border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <a href="#top" aria-label={`${site.name}, back to top`}>
              <Logo />
            </a>
            <p className="mt-4 max-w-[23rem] text-white/75">
              From early ideas to growing brands, we design and build the
              digital tools that help businesses in Nepal move forward.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid gap-2.5">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-link">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#questions" className="text-link">
                  FAQ
                </a>
              </li>
            </ul>
          </nav>
          <address className="grid content-start gap-2.5 not-italic">
            <a
              href={site.phoneHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex w-fit items-center gap-2"
            >
              <WhatsAppIcon className="size-[1.15em] shrink-0" />
              {site.phone}
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-link inline-flex w-fit max-w-full items-center gap-2 break-all"
            >
              <MailIcon className="size-[1.1em] shrink-0" />
              {site.email}
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex w-fit items-center gap-2"
            >
              <FacebookIcon className="size-[1.1em] shrink-0" />
              Facebook <ArrowUpRight className="size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex w-fit items-center gap-2"
            >
              <InstagramIcon className="size-[1.1em] shrink-0" />
              Instagram <ArrowUpRight className="size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={site.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex w-fit items-center gap-2"
            >
              <TikTokIcon className="size-[1.1em] shrink-0" />
              TikTok <ArrowUpRight className="size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={site.locationHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex w-fit items-start gap-2"
            >
              <MapPinIcon className="mt-[0.2em] size-[1.1em] shrink-0" />
              {site.location}
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </address>
        </div>
        <div className="[container-type:inline-size]">
          <p
            aria-hidden="true"
            className="type-wordmark pt-2 pb-4 text-white select-none sm:pb-6"
          >
            {"Vibezen".split("").map((letter, i) => (
              <span
                key={i}
                className="wordmark-letter"
                style={{ "--letter-delay": `${i * 38}ms` } as CSSProperties}
              >
                {letter}
              </span>
            ))}
          </p>
        </div>
        <p className="border-t border-white/10 py-6 text-center text-sm text-white/70">
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
