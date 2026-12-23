import { AnimatePresence, motion, useReducedMotion } from "motion/react-sync";
import { useEffect, useState } from "react";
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

  // Warm the cache for every slide so the photo swaps instantly when the
  // arrows are pressed instead of popping in after the background.
  useEffect(() => {
    for (const testimonial of testimonials) {
      for (const src of [testimonial.image, testimonial.avatar]) {
        const image = new Image();
        image.src = src;
        if (typeof image.decode === "function") {
          image.decode().catch(() => {});
        }
      }
    }
  }, []);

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
          <div className="relative min-h-[19rem] bg-ink/10 md:min-h-[32rem]">
            <img
              src={item.image}
              alt={item.alt}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover grayscale"
              style={{ objectPosition: item.focus }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-ink/5 to-ink/55"
            />
            <div className="absolute top-1/2 left-1/2 size-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[linear-gradient(135deg,#d9fdf7_0%,#5de8d1_45%,#0b5f53_100%)] p-[5px]">
              <div className="relative h-full w-full overflow-hidden rounded-full">
                <img
                  src={item.avatar}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-ink/60 via-ink/10 to-transparent"
                />
              </div>
            </div>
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
                  <blockquote className="font-serif text-[clamp(1.45rem,1rem+1.45vw,2.3rem)] leading-[1.3] font-semibold tracking-[0.015em] text-pretty text-ink/80 italic">
                    “{item.quote}”
                  </blockquote>
                  <div className="mt-7 flex flex-col">
                    <p className="order-1 text-lg leading-snug font-semibold">
                      {item.name}
                    </p>
                    <div className="contents sm:relative sm:order-2 sm:mt-1 sm:block">
                      <p className="order-2 mt-1 leading-snug text-ink/70 sm:mt-0 sm:pr-28">
                        {item.role}
                      </p>
                      <div className="order-4 mt-3 flex gap-4 sm:absolute sm:top-1/2 sm:right-0 sm:mt-0 sm:-translate-y-1/2">
                        <button
                          type="button"
                          aria-label="Previous testimonial"
                          onClick={() => move(-1)}
                          className="grid size-12 place-items-center rounded-full border border-cobalt transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                        >
                          <ArrowLeft className="size-5" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next testimonial"
                          onClick={() => move(1)}
                          className="grid size-12 place-items-center rounded-full border border-cobalt transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                        >
                          <ArrowRight className="size-5" />
                        </button>
                      </div>
                    </div>
                    <p className="order-3 mt-4 text-xs font-semibold tracking-[0.03em] text-cobalt uppercase sm:pr-28">
                      {item.service}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
