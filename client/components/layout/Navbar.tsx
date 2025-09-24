import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navItem = (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-8">
      {[
        { to: "/", label: "Home", end: true },
        { to: "/location", label: "Location" },
        { to: "/alert", label: "Alert" },
        { to: "/precautions", label: "Precautions" },
        { to: "/ai", label: "AI" },
      ].map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to as any}
          end={end as any}
          className={({ isActive }) =>
            cn(
              "relative px-2 py-1 text-sm font-medium transition-colors",
              "text-foreground/70 hover:text-foreground",
              isActive && "text-primary"
            )
          }
        >
          {({ isActive }) => (
            <span className="inline-flex items-center gap-2">
              {label}
              <span
                className={cn(
                  "absolute -bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-primary transition-all duration-300",
                  isActive ? "w-6" : "group-hover:w-6"
                )}
              />
            </span>
          )}
        </NavLink>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b/50 bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-zinc-900/60 dark:border-zinc-800">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="inline-flex items-center gap-2">
          <span className="text-2xl font-extrabold tracking-tight text-primary">DWLR</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-6">
          {navItem}
          <Link
            to="/location"
            className="hidden md:inline-flex items-center rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90"
          >
            Get Started
          </Link>
          <ThemeToggle />
        </nav>
        <div className="sm:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-white/70 text-foreground/80 shadow-sm backdrop-blur hover:bg-white"
            onClick={() => setOpen((v) => !v)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
              <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t bg-white/70 px-4 pb-4 shadow-sm backdrop-blur dark:bg-zinc-900/70 dark:border-zinc-800 sm:hidden">
          {navItem}
        </div>
      )}
    </header>
  );
}
