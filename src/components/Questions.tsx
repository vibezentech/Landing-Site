import { questions } from "@/data/content";

export function Questions() {
  return (
    <section
      id="questions"
      className="bg-white py-24 lg:py-36"
      aria-labelledby="questions-title"
    >
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[0.8fr_1.6fr]">
        <div>
          <p
            className="mb-5 text-sm font-semibold tracking-[0.18em] text-cobalt uppercase"
            data-impeccable-allow-kickers
          >
            FAQ
          </p>
          <h2 id="questions-title" className="type-title">
            Good questions.
          </h2>
        </div>
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:pt-2">
          {questions.map((item) => (
            <div key={item.q}>
              <dt className="text-xl leading-snug font-semibold">{item.q}</dt>
              <dd className="mt-2.5 text-pretty text-ink/75">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
