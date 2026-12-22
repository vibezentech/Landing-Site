import { motion, useReducedMotion } from "motion/react-sync";
import { steps } from "@/data/content";

export function Approach() {
  const reduced = useReducedMotion();
  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-cobalt py-24 text-white lg:py-36"
      aria-labelledby="approach-title"
    >
      <div className="wrap relative">
        <div className="relative">
          <img
            src="/images/approach-zen.png"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute right-0 -bottom-14 h-[calc(100%+9.5rem)] w-auto max-w-none opacity-30 sm:-bottom-44 sm:h-[calc(100%+17rem)] lg:-bottom-[12.5rem] lg:h-[calc(100%+21.5rem)]"
          />
          <p
            className="mb-5 text-sm font-semibold tracking-[0.18em] text-mint uppercase"
            data-impeccable-allow-kickers
          >
            Our approach
          </p>
          <h2 id="approach-title" className="type-title max-w-[15em]">
            Good ideas get better together.
          </h2>
          <p className="type-lead mt-5 max-w-[36rem] text-white/85">
            From the first conversation to launch, we're here to make the
            process feel clear and collaborative.
          </p>
        </div>
        <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-3 lg:mt-20">
          {steps.map((step, i) => (
            <motion.li
              key={step.number}
              className="border-t border-white/40 pt-6"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: i * 0.1 }}
            >
              <span className="font-display text-[2rem] leading-none text-mint">
                {step.number}
              </span>
              <h3 className="mt-8 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 max-w-[22rem] text-white/85">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
