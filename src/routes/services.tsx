import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { SERVICES } from "@/data/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Spa Services & Menu | Cedar & Sage Spa, Allentown PA" },
      {
        name: "description",
        content:
          "Swedish massage, deep tissue massage, botanical facials, and mineral body scrubs at Cedar & Sage Spa in Allentown, PA. Pricing, durations, and what's included.",
      },
      { property: "og:title", content: "Spa Services & Menu | Cedar & Sage Spa" },
      {
        property: "og:description",
        content:
          "Massage, facials, and body scrubs — customized after a personal consultation with a seasoned therapist.",
      },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-6 pt-24 pb-16">
        <Reveal>
          <p className="eyebrow">The Menu</p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-tight sm:text-6xl">
            Treatments built around <em className="text-sage">you</em>.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Every appointment begins with a personal consultation, so your
            therapist can shape the session around what your body needs today.
          </p>
        </Reveal>
      </section>

      <div className="hairline" />

      {SERVICES.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          className="scroll-mt-28 border-b border-border/60"
        >
          <div
            className={`mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 ${
              i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <Reveal>
              <div className="overflow-hidden rounded-[2rem]">
                <img
                  src={s.image}
                  alt={s.name}
                  loading="lazy"
                  width={1200}
                  height={1500}
                  className="h-[30rem] w-full object-cover transition-transform duration-[1400ms] hover:scale-105"
                />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div>
                <p className="eyebrow">{s.duration}</p>
                <h2 className="mt-3 text-4xl">{s.name}</h2>
                <p className="mt-2 font-display text-xl text-sage italic">
                  {s.tagline}
                </p>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
                <ul className="mt-8 space-y-3">
                  {s.includes.map((inc) => (
                    <li key={inc} className="flex items-center gap-3 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <span className="font-display text-3xl">{s.price}</span>
                  <Link to="/contact" className="btn-spa">
                    Book This
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <Reveal>
          <h2 className="text-4xl">Not sure where to begin?</h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Tell us how you've been feeling and we'll recommend the right
            treatment — or pair a scrub with a massage for a half-day of full
            restoration.
          </p>
          <Link to="/contact" className="btn-spa mt-10">
            Talk to Us
          </Link>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
