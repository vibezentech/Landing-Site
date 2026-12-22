import { AnimatePresence, motion, useReducedMotion } from "motion/react-sync";
import { useState } from "react";
import { testimonials } from "@/data/content";
import { ArrowLeft, ArrowRight } from "./Icons";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const item = testimonials[index];
  const move = (direction: number) =>
    setIndex(
      (current) =>
        (current + direction + testimonials.length) % testimonials.length,
    );

  return (
    <section
      id="reviews"
      className="bg-tint py-24 lg:py-36"
      aria-labelledby="reviews-title"
    >
      <div className="wrap">
        <p
          className="mb-5 text-sm font-semibold tracking-[0.18em] text-cobalt uppercase"
          data-impeccable-allow-kickers
        >
          Testimonials
        </p>
        <h2 id="reviews-title" className="type-title-reviews">
          Trusted by{" "}
          <span className="block">businesses across Nepal.</span>
        </h2>
        <div className="mt-12 grid overflow-hidden rounded-3xl bg-white shadow-[0_30px_70px_-35px_rgba(12,25,52,0.4)] md:grid-cols-[0.95fr_1.05fr] lg:mt-16">
          <div className="relative min-h-[19rem] overflow-hidden bg-ink/10 md:min-h-[32rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={item.image}
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: item.focus }}
                initial={reduced ? false : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.45 }}
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-ink/5 to-ink/55"
            />
          </div>
          <div className="flex min-h-[27rem] flex-col p-7 sm:p-10 lg:p-14">
            <div className="flex items-center justify-end gap-4 text-sm font-semibold tracking-[0.12em] text-cobalt uppercase">
              <span className="tabular-nums">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>
            <div
              className="flex flex-1 flex-col justify-center py-10"
              aria-live="polite"
              aria-atomic="true"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={item.name}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: reduced ? 0 : 0.25 }}
                >
                  <blockquote className="text-[clamp(1.45rem,1rem+1.45vw,2.3rem)] leading-[1.3] font-medium tracking-[-0.025em] text-pretty italic">
                    “{item.quote}”
                  </blockquote>
                  <p className="mt-7 leading-snug">
                    <strong className="block text-lg font-semibold">
                      {item.name}
                    </strong>
                    <span className="text-ink/70">{item.role}</span>
                  </p>
                  <p className="mt-4 text-sm font-semibold text-cobalt">
                    {item.service}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => move(-1)}
                className="grid size-12 place-items-center rounded-full border border-ink/25 transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
              >
                <ArrowLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => move(1)}
                className="grid size-12 place-items-center rounded-full border border-ink/25 transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
              >
                <ArrowRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
