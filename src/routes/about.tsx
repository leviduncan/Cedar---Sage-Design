import { createFileRoute, Link } from "@tanstack/react-router";
import { HeartHandshake, Leaf, Sun, Droplets } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import lounge from "@/assets/lounge.jpg";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Cedar & Sage Spa | Wellness Day Spa in Allentown" },
      {
        name: "description",
        content:
          "Meet Cedar & Sage Spa — a full-service Allentown day spa built on botanical care, seasoned therapists, and unhurried time for mind and body wellness.",
      },
      { property: "og:title", content: "About Cedar & Sage Spa" },
      {
        property: "og:description",
        content:
          "A calm sanctuary in Allentown, PA devoted to regular, restorative self-care.",
      },
    ],
  }),
  component: About,
});

const VALUES = [
  {
    icon: Leaf,
    title: "Plant-first",
    body: "Botanical formulas, clean ingredients, and nothing harsh on the skin.",
  },
  {
    icon: HeartHandshake,
    title: "Personal",
    body: "A consultation before every service. You are never a time slot.",
  },
  {
    icon: Sun,
    title: "Unhurried",
    body: "Sessions run on your rhythm, with time to rest before and after.",
  },
  {
    icon: Droplets,
    title: "Restorative",
    body: "Treatments designed for wellness over the long term, not a one-off.",
  },
];

function About() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <img
          src={hero}
          alt="Cedar & Sage Spa treatment suite"
          width={1920}
          height={1280}
          className="h-[52vh] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-12">
          <Reveal>
            <p className="eyebrow">Our Story</p>
            <h1 className="mt-3 max-w-2xl text-5xl leading-tight sm:text-6xl">
              Beauty & wellness, the slow way.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2">
        <Reveal>
          <p className="text-lg leading-relaxed">
            Located just off Calm Blvd in Allentown, Cedar & Sage helps people
            realize how much a spa visit matters — that it isn't just for
            splurging, but that going regularly is genuinely healthy for mind
            and body wellness.
          </p>
        </Reveal>
        <Reveal delay={130}>
          <p className="text-base leading-relaxed text-muted-foreground">
            With seasoned professionals on our team, every appointment starts
            with a personal consultation and the best advice for a customized
            treatment. When you're stressed, massage is one of the finest ways
            to release the tension, headaches, and fatigue that hamper your day
            — and you shouldn't have to live with them. Our rooms are lined in
            cedar, our linens washed in sage and eucalyptus, and our schedule
            built so nobody is ever rushed out the door.
          </p>
        </Reveal>
      </section>

      <section className="border-y border-border/60 bg-secondary/40 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 110}>
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/25">
                  <v.icon className="h-5 w-5 text-primary" />
                </span>
                <h3 className="mt-5 text-2xl">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {v.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem]">
            <img
              src={lounge}
              alt="Cedar & Sage relaxation lounge"
              loading="lazy"
              width={1600}
              height={1100}
              className="w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={130}>
          <div>
            <p className="eyebrow">The Experience</p>
            <h2 className="mt-4 text-4xl">Arrive early. Stay a while.</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Come fifteen minutes before your appointment for tea in the
              lounge, and linger afterward as long as you like. Robes, slippers,
              and quiet are always included.
            </p>
            <Link to="/contact" className="btn-spa mt-10">
              Plan Your Visit
            </Link>
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
