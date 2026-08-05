import { createFileRoute, Link } from "@tanstack/react-router";
import { Flower2, Waves, Sparkles, Clock, MapPin, Quote } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { SERVICES } from "@/data/services";
import hero from "@/assets/hero.jpg";
import lounge from "@/assets/lounge.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cedar & Sage Spa | Luxury Day Spa in Allentown, PA" },
      {
        name: "description",
        content:
          "Cedar & Sage Spa is a full-service day spa in Allentown, PA offering Swedish and deep tissue massage, botanical facials, and body scrubs. Open Mon–Sat, 9am–6pm.",
      },
      { property: "og:title", content: "Cedar & Sage Spa | Luxury Day Spa in Allentown, PA" },
      {
        property: "og:description",
        content:
          "Massage, facials, and body scrubs in a calm cedar-and-sage sanctuary. 123 Calm Blvd, Allentown, PA.",
      },
    ],
  }),
  component: Home,
});

const PILLARS = [
  {
    icon: Flower2,
    title: "Botanical Rituals",
    body: "Cold-pressed oils, mineral salts, and plant clays chosen for your skin and season.",
  },
  {
    icon: Waves,
    title: "Seasoned Therapists",
    body: "Every visit opens with a personal consultation so the treatment is truly yours.",
  },
  {
    icon: Sparkles,
    title: "A Quiet Sanctuary",
    body: "Cedar-lined rooms, warm light, and unhurried time. Your hour belongs to you.",
  },
];

function Home() {
  return (
    <SiteLayout>
      <section className="relative flex min-h-[86vh] items-center overflow-hidden">
        <img
          src={hero}
          alt="Cedar-lined treatment room at Cedar & Sage Spa"
          width={1920}
          height={1280}
          className="ken-burns absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-6 py-28">
          <Reveal>
            <p className="eyebrow text-primary-foreground/70">
              Allentown, Pennsylvania
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] text-primary-foreground sm:text-7xl">
              Tranquility,
              <br />
              <em className="text-sage">for wellness.</em>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 max-w-lg text-base leading-relaxed text-primary-foreground/80">
              A spa visit isn't just for splurging. Going regularly is healthy
              for the mind and the body — and at Cedar & Sage, it's your slice
              of paradise, even if only for an hour or two.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap gap-4 text-primary-foreground">
              <Link to="/contact" className="btn-spa">
                Make an Appointment
              </Link>
              <Link to="/services" className="btn-spa-outline">
                View Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-14 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 130}>
              <div className="group">
                <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent/20">
                  <span className="breathe absolute inset-0 rounded-full bg-accent/25" />
                  <p.icon className="relative h-6 w-6 text-primary" />
                </span>
                <h3 className="mt-6 text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-secondary/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="eyebrow">Our Services</p>
            <h2 className="mt-4 max-w-2xl text-4xl sm:text-5xl">
              Relieve stress and tension.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={i * 110}>
                <Link
                  to="/services"
                  hash={s.slug}
                  className="group block overflow-hidden rounded-t-[7rem] bg-card"
                >
                  <div className="overflow-hidden rounded-t-[7rem]">
                    <img
                      src={s.image}
                      alt={s.name}
                      loading="lazy"
                      width={1200}
                      height={1500}
                      className="h-80 w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />
                  </div>
                  <div className="px-2 py-6">
                    <h3 className="text-xl">{s.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {s.tagline}
                    </p>
                    <p className="mt-4 text-[0.68rem] tracking-[0.24em] uppercase text-primary">
                      {s.price}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem]">
            <img
              src={lounge}
              alt="Relaxation lounge with cedar walls and sage linens"
              loading="lazy"
              width={1600}
              height={1100}
              className="float-slow w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={140}>
          <div>
            <p className="eyebrow">Relax & Enjoy</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">Your slice of paradise</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              With a wide range of treatments, Cedar & Sage becomes your home
              away from home in no time. You're part of a family of guests our
              team knows by name — and it's our privilege to welcome you into
              your own little paradise.
            </p>
            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 text-primary" />
                <p className="text-sm leading-relaxed">
                  <span className="tracking-[0.2em] uppercase">Spa Hours</span>
                  <br />
                  <span className="text-muted-foreground">
                    Monday – Saturday, 9:00am – 6:00pm · Closed Sundays
                  </span>
                </p>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 text-primary" />
                <p className="text-sm leading-relaxed">
                  <span className="tracking-[0.2em] uppercase">Find Us</span>
                  <br />
                  <span className="text-muted-foreground">
                    123 Calm Blvd, Allentown, PA 18104
                  </span>
                </p>
              </div>
            </div>
            <Link to="/contact" className="btn-spa mt-10">
              Book Now
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-border/60 bg-primary py-24 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <Quote className="mx-auto h-8 w-8 opacity-60" />
            <p className="mt-8 font-display text-2xl leading-relaxed sm:text-3xl">
              “I get massages fairly frequently, and this is one of the best
              I've ever had. The decor is perfectly soothing and the treatments
              always leave me feeling like a new person.”
            </p>
            <p className="mt-8 text-[0.68rem] tracking-[0.28em] uppercase opacity-70">
              Emily C. — Guest since 2021
            </p>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
