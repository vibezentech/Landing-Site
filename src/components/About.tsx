import { motion, useReducedMotion } from "motion/react-sync";
import { useState } from "react";
import { cn } from "@/utils/cn";
import { ArrowRight, BadgeCheckIcon } from "./Icons";

export function About() {
  const reduced = useReducedMotion();
  const [showCaption, setShowCaption] = useState(false);
  return (
    <section
      id="about"
      className="overflow-hidden bg-tint py-24 lg:py-36"
      aria-labelledby="about-title"
    >
      <div className="wrap grid items-center gap-x-20 gap-y-10 lg:grid-cols-2">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p
            className="mb-5 text-sm font-semibold tracking-[0.18em] text-cobalt uppercase"
            data-impeccable-allow-kickers
          >
            About Us
          </p>
          <h2
            id="about-title"
            className="type-title-about max-w-[12em] lg:w-[calc(100%+4.5rem)] lg:max-w-none"
          >
            Local understanding.{" "}
            <span className="whitespace-nowrap">Big-picture</span> thinking.
          </h2>
          <p className="type-lead mt-6 max-w-[32rem] text-ink/75">
            Vibezen Technology is a digital partner for businesses in Nepal. We
            bring design, technology and marketing together to help your ideas
            find their place in the world.
          </p>
          <a
            href="#approach"
            className="text-link mt-7 inline-flex items-center gap-2 font-semibold text-cobalt"
          >
            See how we work <ArrowRight className="size-5" />
          </a>
        </motion.div>
        <div className="relative overflow-hidden rounded-3xl shadow-[0_24px_60px_-30px_rgba(12,25,52,0.35)]">
          <motion.img
            src="/images/pradip-bhatta.jpg"
            alt="Portrait of Pradip Bhatta"
            loading="lazy"
            decoding="async"
            className="aspect-[5/4] w-full object-cover object-[center_30%]"
            initial={reduced ? false : { scale: 1.07 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-ink/10 to-ink/85"
          />
          <div className="group absolute right-3 bottom-3 flex items-center sm:right-4 sm:bottom-4">
            <div
              className={cn(
                "pointer-events-none relative z-0 mr-[-0.65rem] flex h-11 translate-x-4 flex-col justify-center pr-5 pl-3 text-right opacity-0 transition-[transform,opacity] duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100",
                showCaption && "translate-x-0 opacity-100",
              )}
            >
              <p className="text-sm leading-none text-white/90 [text-shadow:0_1px_8px_rgba(5,11,22,0.9)]">
                Founder / Director
              </p>
              <p className="mt-1 text-xl leading-none font-semibold text-white [text-shadow:0_1px_10px_rgba(5,11,22,0.9)]">
                Pradip Bhatta
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCaption((value) => !value)}
              aria-label={
                showCaption ? "Hide founder details" : "Show founder details"
              }
              aria-expanded={showCaption}
              className="relative z-10 grid size-11 shrink-0 place-items-center drop-shadow-[0_2px_6px_rgba(5,11,22,0.45)] transition-transform duration-300 hover:scale-105"
            >
              <BadgeCheckIcon className="size-11" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
