import { site } from "@/data/content";
import { WhatsAppIcon } from "./Icons";

/** Floating WhatsApp shortcut, available at any scroll position. */
export function WhatsAppFab() {
  return (
    <a
      href={site.phoneHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_32px_-10px_rgba(5,17,40,0.55)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-6 sm:bottom-6"
    >
      <span className="fab-buzz inline-flex">
        <WhatsAppIcon className="size-7" />
      </span>
    </a>
  );
}
