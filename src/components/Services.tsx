import { motion, useReducedMotion } from "motion/react-sync";
import { useState, type ComponentType, type SVGProps } from "react";
import { services } from "@/data/content";
import {
  ArrowUpRight,
  DesignIcon,
  MarketingIcon,
  MobileAppIcon,
  SoftwareIcon,
  WebsiteIcon,
} from "./Icons";

const serviceIcons: Record<
  string,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  websites: WebsiteIcon,
  apps: MobileAppIcon,
  software: SoftwareIcon,
  marketing: MarketingIcon,
  design: DesignIcon,
};

export function Services() {
  const [open, setOpen] = useState<string | null>(null);
  const reduced = useReducedMotion();
  return (
    <section
      id="services"
      className="bg-white py-24 lg:py-36"
      aria-labelledby="services-title"
    >
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)] lg:self-start">
          <p
            className="mb-5 text-sm font-semibold tracking-[0.18em] text-cobalt uppercase"
            data-impeccable-allow-kickers
          >
            What we do
          </p>
          <h2 id="services-title" className="type-title max-w-[11em]">
            Build right tools for your next step
          </h2>
          <p className="type-lead mt-5 max-w-[27rem] text-ink/75">
            From your first website to your next big idea, we make technology
            work for your business.
          </p>
        </div>
        <div className="border-t border-ink/20">
          {services.map((service, i) => {
            const expanded = open === service.id;
            const Icon = serviceIcons[service.id];
            return (
              <motion.div
                key={service.id}
                className="border-b border-ink/20"
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.045 }}
              >
                <h3>
                  <button
                    type="button"
                    id={`service-${service.id}`}
                    aria-expanded={expanded}
                    aria-controls={`panel-${service.id}`}
                    onClick={() => setOpen(expanded ? null : service.id)}
                    className="group grid w-full grid-cols-[2.75rem_1fr_auto] items-start gap-3 py-6 text-left sm:grid-cols-[3rem_1fr_auto] sm:gap-4"
                  >
                    <span
                      aria-hidden="true"
                      className={`grid size-11 place-items-center rounded-xl transition-colors duration-200 sm:size-12 ${
                        expanded
                          ? "bg-cobalt text-white"
                          : "bg-cobalt/10 text-cobalt group-hover:bg-cobalt group-hover:text-white"
                      }`}
                    >
                      <Icon className="size-6 sm:size-[1.65rem]" />
                    </span>
                    <span>
                      <span className="block text-[1.35rem] leading-tight font-semibold tracking-[-0.02em] sm:text-[1.55rem]">
                        {service.name}
                      </span>
                      <span className="mt-2 block max-w-[34rem] text-base leading-relaxed font-normal text-ink/70">
                        {service.summary}
                      </span>
                    </span>
                    <span
                      className="relative mt-1 grid size-9 place-items-center rounded-full border border-ink/25 transition-colors group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white"
                      aria-hidden="true"
                    >
                      <span className="absolute h-[1.5px] w-3 bg-current" />
                      <span
                        className={`absolute h-3 w-[1.5px] bg-current transition-transform duration-300 ${expanded ? "rotate-90" : ""}`}
                      />
                    </span>
                  </button>
                </h3>
                <motion.div
                  id={`panel-${service.id}`}
                  role="region"
                  aria-labelledby={`service-${service.id}`}
                  aria-hidden={!expanded}
                  inert={!expanded}
                  initial={false}
                  animate={{
                    height: expanded ? "auto" : 0,
                    opacity: expanded ? 1 : 0,
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden"
                >
                  <div className="ml-[3.5rem] pb-7 sm:ml-[4rem]">
                    <p className="max-w-[34rem] text-ink/75">
                      {service.details}
                    </p>
                    <p className="mt-4 text-[0.83rem] font-semibold tracking-[0.04em] text-cobalt">
                      {service.examples}
                    </p>
                    <a
                      href="#contact"
                      className="text-link mt-5 inline-flex items-center gap-1.5 font-semibold text-cobalt"
                    >
                      Discuss your project <ArrowUpRight className="size-4" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
