import { motion, useReducedMotion } from "motion/react-sync";
import { ArrowRight } from "../Icons";
import { ButtonLink } from "../Button";

export function Hero() {
  const reduced = useReducedMotion();
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy pt-[var(--nav-h)] text-white [--focus:var(--color-mint)]"
    >
      <motion.img
        src="/images/kathmandu-team.jpg"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
        initial={reduced ? false : { scale: 1.045 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
      />
      <div className="hero-shade absolute inset-0" />
      <div className="wrap relative z-10 py-20 sm:py-28 lg:py-32">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[46rem]"
        >
          <h1 className="type-hero">
            Let&apos;s{" "}
            <span className="font-brush">vibe</span>
            <br />
            Together
          </h1>
          <p className="type-lead mt-7 max-w-[35rem] text-pretty text-white">
            From first sketch to live launch. We partner with businesses across
            Nepal to build and deploy websites, apps, and software solutions
            people actually need.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#services" tone="mint">
              Explore our services <ArrowRight className="size-5" />
            </ButtonLink>
            <ButtonLink href="#contact" tone="outline">
              Start a project
            </ButtonLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
