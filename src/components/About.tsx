import { motion, useReducedMotion } from "motion/react-sync";
import { CodeTyping } from "./CodeTyping";
import { ArrowRight } from "./Icons";

export function About() {
  const reduced = useReducedMotion();
  return (
    <section
      id="about"
      className="overflow-hidden bg-tint py-24 lg:py-36"
      aria-labelledby="about-title"
    >
      <div className="wrap grid items-start gap-x-20 gap-y-10 lg:grid-cols-2 lg:gap-x-50">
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
        <motion.div
          className="min-w-0 lg:self-stretch"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <CodeTyping />
        </motion.div>
      </div>
    </section>
  );
}
