import { useState, type FormEvent } from "react";
import { site } from "@/data/content";
import {
  ArrowUpRight,
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./Icons";
import { Button } from "./Button";
import { ServiceSelect } from "./ServiceSelect";

type Fields = {
  name: string;
  contact: string;
  service: string;
  message: string;
};
const empty: Fields = { name: "", contact: "", service: "", message: "" };

function makeEmail(fields: Fields) {
  const subject = fields.service
    ? `Project enquiry: ${fields.service}`
    : "Project enquiry";
  const body = [
    `Name: ${fields.name.trim()}`,
    `Email: ${fields.contact.trim()}`,
    fields.service && `Interested in: ${fields.service}`,
    "",
    "Project details:",
    fields.message.trim() || "I'd like to discuss my idea with you.",
  ]
    .filter((line): line is string => typeof line === "string")
    .join("\n");
  return `mailto:${site.enquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(empty);
  const [draft, setDraft] = useState("");
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const set = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setDraft("");
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const problems: Partial<Fields> = {};
    if (!fields.name.trim()) problems.name = "Please enter your name.";
    if (!fields.contact.trim())
      problems.contact = "Please enter your email.";
    setErrors(problems);
    if (problems.name || problems.contact) {
      document
        .getElementById(problems.name ? "contact-name" : "contact-reach")
        ?.focus();
      return;
    }
    const link = makeEmail(fields);
    setDraft(link);
    window.location.href = link;
    // The mailto link does not navigate away, so clear the fields once the
    // draft is handed to the email app; the draft link stays available below.
    setFields(empty);
  };

  return (
    <section
      id="contact"
      className="bg-cobalt py-24 text-white [--focus:var(--color-mint)] lg:py-36"
      aria-labelledby="contact-title"
    >
      <div className="wrap grid gap-x-24 gap-y-14 lg:grid-cols-[1fr_1fr]">
        <div>
          <p
            className="mb-5 text-sm font-semibold tracking-[0.18em] text-mint uppercase"
            data-impeccable-allow-kickers
          >
            Let's work together
          </p>
          <h2 id="contact-title" className="type-title max-w-[11em]">
            Have an idea? Let's bring it to life.
          </h2>
          <p className="type-lead mt-6 max-w-[30rem] text-white/80">
            Tell us what you are working on. We'd love to hear about your
            business and what you want to build.
          </p>
          <div className="mt-10 grid gap-6">
            <div>
              <p className="text-sm text-white/75">Call us</p>
              <a
                href={site.phoneHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link mt-1 inline-flex items-center gap-2 text-[1.45rem] font-semibold text-white"
              >
                <WhatsAppIcon className="size-[1.15em] shrink-0" />
                {site.phone}
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
            </div>
            <div>
              <p className="text-sm text-white/75">Email us</p>
              <a
                href={`mailto:${site.email}`}
                className="text-link mt-1 inline-block break-all text-lg font-semibold text-white"
              >
                {site.email}
              </a>
            </div>
            <div>
              <p className="text-sm text-white/75">Find us online</p>
              <div className="mt-1 flex flex-wrap gap-x-6 gap-y-2">
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex items-center gap-2 text-lg font-semibold"
                >
                  <FacebookIcon className="size-5" /> Facebook{" "}
                  <ArrowUpRight className="size-4" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex items-center gap-2 text-lg font-semibold"
                >
                  <InstagramIcon className="size-5" /> Instagram{" "}
                  <ArrowUpRight className="size-4" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href={site.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex items-center gap-2 text-lg font-semibold"
                >
                  <TikTokIcon className="size-5" /> TikTok{" "}
                  <ArrowUpRight className="size-4" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <form
          noValidate
          onSubmit={submit}
          className="grid content-start gap-5 lg:pt-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-semibold"
              >
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "contact-name-error" : undefined
                }
                value={fields.name}
                onChange={(event) => set("name", event.target.value)}
                placeholder="Your name"
                className="field-control"
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  className="mt-2 text-sm text-[#ffd6d6]"
                >
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="contact-reach"
                className="mb-2 block text-sm font-semibold"
              >
                Email
              </label>
              <input
                id="contact-reach"
                name="contact"
                type="email"
                autoComplete="email"
                required
                aria-invalid={Boolean(errors.contact)}
                aria-describedby={
                  errors.contact ? "contact-reach-error" : undefined
                }
                value={fields.contact}
                onChange={(event) => set("contact", event.target.value)}
                placeholder="Your email address"
                className="field-control"
              />
              {errors.contact && (
                <p
                  id="contact-reach-error"
                  className="mt-2 text-sm text-[#ffd6d6]"
                >
                  {errors.contact}
                </p>
              )}
            </div>
          </div>
          <div>
            <label
              htmlFor="contact-service"
              className="mb-2 block text-sm font-semibold"
            >
              What can we help with?
            </label>
            <ServiceSelect
              id="contact-service"
              value={fields.service}
              onChange={(value) => set("service", value)}
            />
          </div>
          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-sm font-semibold"
            >
              Tell us a little about your project
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={fields.message}
              onChange={(event) => set("message", event.target.value)}
              placeholder="Your idea, goals or questions..."
              className="field-control resize-y"
            />
          </div>
          <div>
            <Button type="submit" tone="mint" className="w-full sm:w-auto">
              Prepare my message <ArrowUpRight className="size-5" />
            </Button>
          </div>
          {draft && (
            <p
              role="status"
              className="border-l-2 border-mint pl-4 text-sm text-white/85"
            >
              Your email draft is ready. Please send it from your email app.{" "}
              <a className="underline underline-offset-4" href={draft}>
                Open the draft again
              </a>
              .
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
