import { motion, useReducedMotion } from "motion/react-sync";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/data/content";
import { cn } from "@/utils/cn";
import { CheckIcon, CloseIcon, GiftIcon, WhatsAppIcon } from "./Icons";

/** How long the page waits before the holiday offer first appears. */
const APPEAR_DELAY_MS = 5000;

const offers = [
  {
    id: "landing",
    label: "A landing page redesign for your local business.",
    message:
      "Hi Vibezen! Merry Christmas 🎄 I'd like to claim the free landing page redesign for my local business.",
  },
  {
    id: "consult",
    label: "A consultation for your app or software idea.",
    message:
      "Hi Vibezen! Merry Christmas 🎄 I'd like to book a free consultation for my app or software idea.",
  },
] as const;

type OfferId = (typeof offers)[number]["id"];

/** Little pieces that burst out of the gift button every few seconds. */
const confetti = [
  { dx: -38, dy: -44, rot: -150, color: "#ffd27a", size: 6, round: false, delay: 0 },
  { dx: -22, dy: -60, rot: 130, color: "#5de8d1", size: 5, round: true, delay: 0.04 },
  { dx: -8, dy: -52, rot: -90, color: "#f7f4ec", size: 5, round: false, delay: 0.08 },
  { dx: 8, dy: -64, rot: 170, color: "#ffb3b3", size: 6, round: false, delay: 0.02 },
  { dx: 22, dy: -50, rot: -120, color: "#ffd27a", size: 5, round: true, delay: 0.06 },
  { dx: 38, dy: -40, rot: 140, color: "#5de8d1", size: 6, round: false, delay: 0.1 },
  { dx: -30, dy: -26, rot: 100, color: "#f7f4ec", size: 4, round: true, delay: 0.12 },
  { dx: 30, dy: -24, rot: -170, color: "#ffb3b3", size: 4, round: true, delay: 0.09 },
  { dx: -14, dy: -34, rot: 60, color: "#ffd27a", size: 4, round: false, delay: 0.14 },
  { dx: 16, dy: -36, rot: -60, color: "#f7f4ec", size: 4, round: false, delay: 0.11 },
];

const flakes = [
  { left: "4%", size: 5, duration: 11, delay: -4, opacity: 0.7 },
  { left: "8%", size: 3, duration: 8, delay: -1, opacity: 0.5 },
  { left: "12%", size: 4, duration: 13, delay: -7, opacity: 0.6 },
  { left: "16%", size: 6, duration: 10, delay: -2, opacity: 0.8 },
  { left: "20%", size: 3, duration: 12, delay: -9, opacity: 0.45 },
  { left: "24%", size: 4, duration: 9, delay: -5, opacity: 0.65 },
  { left: "28%", size: 5, duration: 14, delay: -11, opacity: 0.55 },
  { left: "32%", size: 3, duration: 8.5, delay: -3, opacity: 0.5 },
  { left: "36%", size: 4, duration: 11.5, delay: -8, opacity: 0.7 },
  { left: "40%", size: 6, duration: 10.5, delay: -6, opacity: 0.75 },
  { left: "44%", size: 3, duration: 13.5, delay: -10, opacity: 0.4 },
  { left: "48%", size: 5, duration: 9.5, delay: -1.5, opacity: 0.6 },
  { left: "52%", size: 4, duration: 12.5, delay: -7.5, opacity: 0.55 },
  { left: "56%", size: 3, duration: 8, delay: -4.5, opacity: 0.5 },
  { left: "60%", size: 5, duration: 11, delay: -9.5, opacity: 0.65 },
  { left: "64%", size: 4, duration: 9, delay: -2.5, opacity: 0.6 },
  { left: "68%", size: 3, duration: 13, delay: -6.5, opacity: 0.45 },
  { left: "72%", size: 6, duration: 10, delay: -12, opacity: 0.7 },
  { left: "76%", size: 4, duration: 12, delay: -5.5, opacity: 0.5 },
  { left: "80%", size: 5, duration: 8.5, delay: -8.5, opacity: 0.6 },
  { left: "84%", size: 3, duration: 14, delay: -3.5, opacity: 0.4 },
  { left: "88%", size: 6, duration: 11, delay: -10.5, opacity: 0.75 },
  { left: "92%", size: 4, duration: 9, delay: -1, opacity: 0.55 },
  { left: "96%", size: 3, duration: 12.5, delay: -7, opacity: 0.45 },
  { left: "10%", size: 2.5, duration: 7.5, delay: -6, opacity: 0.35 },
  { left: "34%", size: 2.5, duration: 8, delay: -2, opacity: 0.3 },
  { left: "58%", size: 2.5, duration: 7, delay: -11, opacity: 0.35 },
  { left: "86%", size: 2.5, duration: 7.5, delay: -4, opacity: 0.3 },
];

function StringLights({
  className,
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  const bulbs: Array<[number, number]> = [
    [10, 13],
    [30, 24],
    [50, 25],
    [70, 19],
    [90, 12],
    [110, 12],
    [130, 21],
    [150, 28],
    [170, 22],
  ];
  return (
    <svg
      viewBox="0 0 180 64"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M-6 4C22 30 46 30 66 20S112 6 132 20s34 16 54 2"
        stroke="#2f5d3a"
        strokeWidth="1.4"
      />
      {bulbs.map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y + 3} r="6" fill="#ffd27a" opacity="0.18" />
          <rect
            x={x - 1.6}
            y={y - 2}
            width="3.2"
            height="3"
            rx="1"
            fill="#7a5a1c"
          />
          <circle cx={x} cy={y + 3} r="2.6" fill="#ffe0a0" />
        </g>
      ))}
    </svg>
  );
}

function ChristmasTree({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 260" fill="none" aria-hidden="true" className={className}>
      <ellipse cx="100" cy="252" rx="70" ry="9" fill="#3d060b" opacity="0.55" />
      <rect x="91" y="226" width="18" height="30" rx="4" fill="#6b3a1f" />
      <path d="M100 30 137 94q4 9-6 9H69q-10 0-6-9Z" fill="#2f8f5b" />
      <path d="M100 68 151 148q5 9-5 9H54q-10 0-5-9Z" fill="#247a4b" />
      <path d="M100 112 169 224q5 9-5 9H36q-10 0-5-9Z" fill="#1b633c" />
      <path
        d="M69 98h62"
        stroke="#eaf7ee"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M54 152h92"
        stroke="#eaf7ee"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M36 228h128"
        stroke="#eaf7ee"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M100 2 106.5 15.5 121 17.5 110.5 28 113 42.5 100 35.5 87 42.5 89.5 28 79 17.5 93.5 15.5Z"
        fill="#ffd27a"
      />
      <path
        d="M62 122q38 22 76 0"
        stroke="#ffd27a"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M44 186q56 30 112 0"
        stroke="#ffd27a"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="83" cy="88" r="4.6" fill="#ffd27a" />
      <circle cx="116" cy="120" r="5" fill="#f7f4ec" />
      <circle cx="72" cy="142" r="4.6" fill="#ffd27a" />
      <circle cx="128" cy="168" r="5.4" fill="#f7f4ec" />
      <circle cx="92" cy="196" r="5.4" fill="#ffd27a" />
      <circle cx="140" cy="212" r="4.4" fill="#f7f4ec" />
      <circle cx="62" cy="210" r="4.4" fill="#ffd27a" />
      <circle cx="100" cy="52" r="2" fill="#fff" opacity="0.8" />
      <circle cx="86" cy="118" r="1.8" fill="#fff" opacity="0.7" />
      <circle cx="112" cy="146" r="1.8" fill="#fff" opacity="0.65" />
      <circle cx="76" cy="178" r="2" fill="#fff" opacity="0.7" />
      <circle cx="120" cy="196" r="1.6" fill="#fff" opacity="0.6" />
    </svg>
  );
}

function GiftBoxes({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 100" fill="none" aria-hidden="true" className={className}>
      <rect x="140" y="44" width="52" height="52" rx="5" fill="#2f8f5b" />
      <rect x="135" y="34" width="62" height="14" rx="3" fill="#3aa06b" />
      <rect x="162" y="34" width="8" height="62" fill="#ffd27a" />
      <ellipse
        cx="158"
        cy="30"
        rx="9"
        ry="5.5"
        transform="rotate(-24 158 30)"
        fill="#ffd27a"
      />
      <ellipse
        cx="174"
        cy="30"
        rx="9"
        ry="5.5"
        transform="rotate(24 174 30)"
        fill="#ffd27a"
      />
      <circle cx="166" cy="31" r="3.5" fill="#ffe3a3" />

      <rect x="10" y="48" width="58" height="48" rx="5" fill="#ffd27a" />
      <rect x="5" y="38" width="68" height="15" rx="3" fill="#ffe3a3" />
      <rect x="35" y="38" width="8" height="58" fill="#a50f19" />
      <ellipse
        cx="31"
        cy="34"
        rx="9"
        ry="5.5"
        transform="rotate(-24 31 34)"
        fill="#ffe3a3"
      />
      <ellipse
        cx="47"
        cy="34"
        rx="9"
        ry="5.5"
        transform="rotate(24 47 34)"
        fill="#ffe3a3"
      />
      <circle cx="39" cy="35" r="3.5" fill="#ffd27a" />

      <rect x="82" y="62" width="46" height="34" rx="4" fill="#f7f4ec" />
      <rect x="77" y="54" width="56" height="12" rx="3" fill="#fff" />
      <rect x="101" y="54" width="7" height="42" fill="#2f8f5b" />
      <ellipse
        cx="98"
        cy="51"
        rx="7"
        ry="4.5"
        transform="rotate(-24 98 51)"
        fill="#2f8f5b"
      />
      <ellipse
        cx="111"
        cy="51"
        rx="7"
        ry="4.5"
        transform="rotate(24 111 51)"
        fill="#2f8f5b"
      />
      <circle cx="104.5" cy="52" r="2.8" fill="#5de8d1" />

      <rect x="120" y="78" width="26" height="18" rx="3" fill="#5de8d1" />
      <rect x="117" y="73" width="32" height="8" rx="2" fill="#8ff0e2" />
      <rect x="131" y="73" width="4" height="23" fill="#a50f19" />

      <circle cx="132" cy="26" r="1.8" fill="#fff" opacity="0.7" />
      <circle cx="26" cy="28" r="1.6" fill="#fff" opacity="0.6" />
      <circle cx="196" cy="20" r="1.4" fill="#fff" opacity="0.5" />
    </svg>
  );
}

/** Holiday offer modal that appears a few seconds after the page loads. */
export function ChristmasPromo() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<OfferId>(offers[0].id);
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const appearTimer = useRef<number | null>(null);

  useEffect(() => {
    appearTimer.current = window.setTimeout(
      () => setOpen(true),
      APPEAR_DELAY_MS,
    );
    return () => {
      if (appearTimer.current) window.clearTimeout(appearTimer.current);
    };
  }, []);

  const openPromo = useCallback(() => {
    if (appearTimer.current) {
      window.clearTimeout(appearTimer.current);
      appearTimer.current = null;
    }
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    const { body, documentElement } = document;
    const previousBody = body.style.overflow;
    const previousHtml = documentElement.style.overflow;
    body.style.overflow = "hidden";
    documentElement.style.overflow = "hidden";
    window.dispatchEvent(
      new CustomEvent("vibezen:scroll-lock", { detail: true }),
    );
    dialogRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow = previousBody;
      documentElement.style.overflow = previousHtml;
      window.dispatchEvent(
        new CustomEvent("vibezen:scroll-lock", { detail: false }),
      );
      lastFocused.current?.focus?.({ preventScroll: true });
    };
  }, [open, close]);

  const offer = offers.find((item) => item.id === selected) ?? offers[0];
  const claimHref = `${site.phoneHref}?text=${encodeURIComponent(offer.message)}`;

  return (
    <>
      <button
        type="button"
        onClick={openPromo}
        aria-label="Open the Christmas offer"
        aria-haspopup="dialog"
        className="fixed right-4 bottom-[5.25rem] z-40 grid size-14 place-items-center transition-transform duration-200 hover:scale-110 active:scale-95 sm:right-6 sm:bottom-[5.75rem]"
      >
        <span className="relative grid place-items-center">
          <GiftIcon className="size-14" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2"
          >
            {confetti.map((piece, index) => (
              <span
                key={index}
                className="promo-confetti"
                style={
                  {
                    "--dx": `${piece.dx}px`,
                    "--dy": `${piece.dy}px`,
                    "--rot": `${piece.rot}deg`,
                    backgroundColor: piece.color,
                    width: piece.size,
                    height: piece.round ? piece.size : piece.size * 0.55,
                    borderRadius: piece.round ? "9999px" : "1px",
                    animationDelay: `${piece.delay}s`,
                  } as CSSProperties
                }
              />
            ))}
          </span>
        </span>
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain">
          <motion.div
            className="flex min-h-full items-center justify-center bg-midnight/70 p-4 backdrop-blur-sm sm:p-6"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="christmas-promo-title"
              aria-describedby="christmas-promo-copy"
              tabIndex={-1}
              className="relative w-full max-w-[54rem] overflow-hidden rounded-[1.75rem] bg-[linear-gradient(155deg,#c81723_0%,#ad101b_48%,#7f0a13_100%)] text-white shadow-[0_40px_90px_-28px_rgba(5,11,22,0.85)] outline-none"
              initial={reduced ? false : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-[#ffb02e]/20 blur-3xl"
              />
              <StringLights className="pointer-events-none absolute -top-1 left-0 w-44 sm:w-56" />
              <StringLights
                flip
                className="pointer-events-none absolute -top-1 right-0 w-44 sm:w-56"
              />
              <div
                aria-hidden="true"
                className="promo-snow pointer-events-none absolute inset-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                {flakes.map((flake, index) => (
                  <span
                    key={index}
                    className="promo-flake"
                    style={{
                      left: flake.left,
                      width: flake.size,
                      height: flake.size,
                      opacity: flake.opacity,
                      animationDuration: `${flake.duration}s`,
                      animationDelay: `${flake.delay}s`,
                    }}
                  />
                ))}
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -bottom-10 w-48 opacity-25 sm:-right-4 sm:-bottom-8 sm:w-72 sm:opacity-95"
              >
                <ChristmasTree className="w-full" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 w-48 opacity-25 sm:right-1 sm:bottom-1 sm:w-64 sm:opacity-95"
              >
                <GiftBoxes className="w-full" />
              </div>

              <button
                type="button"
                onClick={close}
                aria-label="Close the Christmas offer"
                className="absolute top-4 right-4 z-20 grid size-9 place-items-center rounded-full bg-white text-[#a30f17] shadow-sm transition-colors hover:bg-[#ffe3a3]"
              >
                <CloseIcon className="size-4" />
              </button>

              <div className="relative z-10 px-6 pt-12 pb-8 sm:px-14 sm:pt-16 sm:pb-12">
                <p className="font-serif text-[2rem] leading-[1.02] tracking-[0.01em] text-[#ffe6bd] italic sm:text-[2.6rem]">
                  Merry Christmas from Vibezen
                </p>
                <h2
                  id="christmas-promo-title"
                  className="mt-3 max-w-[18ch] font-display text-[clamp(1.75rem,1.1rem+2.6vw,3.1rem)] leading-[1.04] tracking-[-0.02em]"
                >
                  A free gift for your business.
                </h2>
                <p
                  id="christmas-promo-copy"
                  className="mt-4 max-w-[32rem] text-white/90"
                >
                  We&apos;re wrapping up the year with one free offer.
                </p>

                <div
                  role="radiogroup"
                  aria-label="Choose your free offer"
                  className="mt-4 max-w-[32rem] space-y-2.5"
                >
                  {offers.map((item) => {
                    const checked = item.id === selected;
                    return (
                      <label
                        key={item.id}
                        className={cn(
                          "flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 transition-colors",
                          checked
                            ? "border-white/60 bg-white/10"
                            : "border-white/25 hover:border-white/40 hover:bg-white/5",
                        )}
                      >
                        <input
                          type="radio"
                          name="christmas-offer"
                          value={item.id}
                          checked={checked}
                          onChange={() => setSelected(item.id)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-[5px] border-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white",
                            checked
                              ? "border-[#ffd27a] bg-[#ffd27a] text-[#7f0a13]"
                              : "border-white/60 text-transparent",
                          )}
                        >
                          <CheckIcon className="size-3.5" />
                        </span>
                        <span>{item.label}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={claimHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 min-w-[15rem] items-center justify-center gap-2.5 rounded-full bg-white px-10 py-3 font-semibold text-[#a30f17] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="size-5" />
                    Claim your gift
                  </a>
                  <button
                    type="button"
                    onClick={close}
                    className="rounded-full px-4 py-2.5 text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    Maybe later
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </>
  );
}
