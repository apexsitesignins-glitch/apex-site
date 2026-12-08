import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/apex-logo.png";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", to: "/" },
  { label: "Divisions", to: "/divisions" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-border bg-background/90 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo} alt="APEX logo" width={40} height={40} className="h-9 w-9 sm:h-10 sm:w-10" />
          <span className="font-display text-lg font-extrabold uppercase tracking-[0.42em] text-silver-sheen">
            Apex
          </span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-foreground" }}
              className="group relative text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-crimson transition-all duration-500 group-hover:w-full" />
            </Link>
          ))}
          <a
            href="mailto:apexsupport.info@gmail.com"
            className="rounded-full bg-crimson px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-all duration-500 hover:shadow-[var(--shadow-crimson)] hover:brightness-110"
          >
            Contact Us
          </a>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <a
            href="mailto:apexsupport.info@gmail.com"
            className="rounded-full bg-crimson px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-all duration-500 hover:shadow-[var(--shadow-crimson)] hover:brightness-110"
          >
            Contact Us
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="text-silver"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background/95 px-5 pb-8 pt-2 backdrop-blur-xl md:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: l.to === "/" }}
              className="block border-b border-border/60 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-foreground"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="mailto:apexsupport.info@gmail.com"
            onClick={() => setOpen(false)}
            className="mt-6 block rounded-full bg-crimson px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.28em] text-primary-foreground"
          >
            Contact Us
          </a>
        </nav>
      )}
    </header>
  );
}
