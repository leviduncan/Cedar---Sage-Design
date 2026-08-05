import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, Phone, Mail } from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { SERVICES } from "@/data/services";
import scrub from "@/assets/scrub.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book an Appointment | Cedar & Sage Spa, Allentown PA" },
      {
        name: "description",
        content:
          "Book a massage, facial, or body scrub at Cedar & Sage Spa, 123 Calm Blvd, Allentown PA 18104. Open Monday through Saturday, 9am to 6pm. Closed Sundays.",
      },
      { property: "og:title", content: "Book an Appointment | Cedar & Sage Spa" },
      {
        property: "og:description",
        content:
          "123 Calm Blvd, Allentown, PA 18104 · Mon–Sat 9am–6pm · Closed Sundays.",
      },
    ],
  }),
  component: Contact,
});

const HOURS = [
  ["Monday", "9:00am – 6:00pm"],
  ["Tuesday", "9:00am – 6:00pm"],
  ["Wednesday", "9:00am – 6:00pm"],
  ["Thursday", "9:00am – 6:00pm"],
  ["Friday", "9:00am – 6:00pm"],
  ["Saturday", "9:00am – 6:00pm"],
  ["Sunday", "Closed"],
];

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-6 pt-24 pb-14">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 max-w-2xl text-5xl leading-tight sm:text-6xl">
            Make an <em className="text-sage">appointment</em>.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 pb-24 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-5 rounded-[2rem] border border-border/70 bg-card p-8 sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="eyebrow">Name</span>
                <input
                  required
                  className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none transition-colors focus:border-primary"
                />
              </label>
              <label className="block">
                <span className="eyebrow">Phone</span>
                <input
                  required
                  className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none transition-colors focus:border-primary"
                />
              </label>
            </div>
            <label className="block">
              <span className="eyebrow">Email</span>
              <input
                type="email"
                required
                className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none transition-colors focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="eyebrow">Service</span>
              <select className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-primary">
                {SERVICES.map((s) => (
                  <option key={s.slug}>{s.name}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="eyebrow">Anything we should know?</span>
              <textarea
                rows={4}
                className="mt-2 w-full resize-none border-b border-border bg-transparent py-2 outline-none transition-colors focus:border-primary"
              />
            </label>
            <button type="submit" className="btn-spa w-full sm:w-auto">
              {sent ? "Request Sent" : "Request Appointment"}
            </button>
            {sent && (
              <p className="animate-fade-in text-sm text-primary">
                Thank you — we'll confirm your appointment by phone within one
                business day.
              </p>
            )}
          </form>
        </Reveal>

        <Reveal delay={140}>
          <div className="space-y-10">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-5 w-5 text-primary" />
              <p className="text-sm leading-relaxed">
                <span className="tracking-[0.2em] uppercase">Visit</span>
                <br />
                <span className="text-muted-foreground">
                  123 Calm Blvd
                  <br />
                  Allentown, PA 18104
                </span>
              </p>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="mt-1 h-5 w-5 text-primary" />
              <p className="text-sm leading-relaxed">
                <span className="tracking-[0.2em] uppercase">Call</span>
                <br />
                <span className="text-muted-foreground">(610) 555-0142</span>
              </p>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="mt-1 h-5 w-5 text-primary" />
              <p className="text-sm leading-relaxed">
                <span className="tracking-[0.2em] uppercase">Email</span>
                <br />
                <span className="text-muted-foreground">
                  hello@cedarandsagespa.com
                </span>
              </p>
            </div>

            <div className="rounded-[2rem] border border-border/70 bg-secondary/50 p-8">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <h2 className="text-2xl">Spa Hours</h2>
              </div>
              <dl className="mt-6 space-y-3 text-sm">
                {HOURS.map(([day, time]) => (
                  <div
                    key={day}
                    className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-2 last:border-0"
                  >
                    <dt className="tracking-[0.14em] uppercase text-[0.7rem]">
                      {day}
                    </dt>
                    <dd className="text-muted-foreground">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="overflow-hidden rounded-[2rem]">
              <img
                src={scrub}
                alt="Spa body scrub ingredients"
                loading="lazy"
                width={1200}
                height={1500}
                className="h-64 w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
