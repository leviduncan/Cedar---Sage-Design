import { Link } from "@tanstack/react-router";
import { Leaf, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function Wordmark() {
  return (
    <Link to="/" className="group flex items-center gap-3">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-current/25">
        <Leaf className="h-4 w-4 transition-transform duration-500 group-hover:rotate-12" />
      </span>
      <span className="font-display text-lg leading-none tracking-[0.18em] uppercase">
        Cedar <span className="text-sage">&</span> Sage
      </span>
    </Link>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Wordmark />
          <nav className="hidden items-center gap-10 md:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "text-primary" }}
                className="relative text-[0.7rem] tracking-[0.24em] uppercase transition-colors hover:text-primary after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden md:block">
            <Link to="/contact" className="btn-spa">
              Book Now
            </Link>
          </div>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open && (
          <div className="animate-fade-in border-t border-border/60 md:hidden">
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="py-3 text-[0.72rem] tracking-[0.24em] uppercase"
                >
                  {n.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="mt-24 border-t border-border/60 bg-secondary/50">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A full-service day spa in Allentown devoted to slow, restorative
              care for the body and mind.
            </p>
          </div>
          <div>
            <p className="eyebrow">Visit</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              123 Calm Blvd
              <br />
              Allentown, PA 18104
            </p>
          </div>
          <div>
            <p className="eyebrow">Hours</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Monday – Saturday · 9:00am – 6:00pm
              <br />
              Sunday · Closed
            </p>
          </div>
        </div>
        <div className="hairline" />
        <p className="px-6 py-6 text-center text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground">
          © {new Date().getFullYear()} Cedar & Sage Spa
        </p>
      </footer>
    </div>
  );
}
