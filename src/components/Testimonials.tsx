import { AnimatePresence, motion, useReducedMotion } from "motion/react-sync";
import { useEffect, useState } from "react";
import { testimonials } from "@/data/content";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const item = testimonials[index];

  // Loop through the reviews automatically, five seconds each.
  useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % testimonials.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, []);

  // Warm the cache so each slide appears instantly.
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
          <div className="relative min-h-[19rem] bg-tint md:min-h-[32rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={item.image}
                src={item.image}
                alt={item.alt}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover grayscale"
                style={{ objectPosition: item.focus }}
                initial={reduced ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? undefined : { opacity: 0, x: -24 }}
                transition={{
                  duration: reduced ? 0 : 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </AnimatePresence>
          </div>
          <div className="flex min-h-[27rem] flex-col p-7 sm:p-10 lg:p-14">
            <div className="flex items-center justify-end gap-4 text-sm font-semibold tracking-[0.12em] text-cobalt uppercase">
              <span className="tabular-nums">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>
            <div
              className="flex flex-1 flex-col justify-center py-8"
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
                  <div className="mt-7 flex items-center gap-5">
                    <div className="size-24 shrink-0 overflow-hidden rounded-full shadow-[0_10px_28px_-12px_rgba(5,11,22,0.45)] sm:size-28">
                      <img
                        src={item.avatar}
                        alt=""
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-lg leading-snug font-semibold">
                        {item.name}
                      </p>
                      <p className="mt-2 leading-snug text-ink/70">
                        {item.role}
                      </p>
                      <p className="mt-2 text-xs font-semibold tracking-[0.03em] text-cobalt uppercase">
                        {item.service}
                      </p>
                    </div>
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
