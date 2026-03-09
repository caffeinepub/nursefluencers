import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
          data-ocid="nav.link"
        >
          <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center">
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              role="img"
              aria-label="NurseFluencers logo"
            >
              <path
                d="M9 2C6 2 3.5 4 3.5 7c0 2.5 1.5 4.5 3.5 5.5V15h4v-2.5c2-1 3.5-3 3.5-5.5C14.5 4 12 2 9 2z"
                fill="white"
              />
              <circle cx="7" cy="6.5" r="1" fill="oklch(0.596 0.145 176.8)" />
              <circle cx="11" cy="6.5" r="1" fill="oklch(0.596 0.145 176.8)" />
            </svg>
          </div>
          <span className="text-teal font-extrabold text-xl tracking-tight group-hover:opacity-80 transition-opacity">
            NurseFluencers
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/directory"
            search={{}}
            data-ocid="nav.link"
            className={`text-sm font-semibold transition-colors ${
              location.pathname === "/directory"
                ? "text-teal"
                : "text-foreground/70 hover:text-teal"
            }`}
          >
            Directory
          </Link>
          <Link
            to="/list"
            data-ocid="nav.link"
            className={`text-sm font-semibold transition-colors ${
              location.pathname === "/list"
                ? "text-teal"
                : "text-foreground/70 hover:text-teal"
            }`}
          >
            List Your Profile
          </Link>
          <Button
            asChild
            size="sm"
            className="bg-teal hover:bg-teal-dark text-white font-semibold rounded-full px-5"
          >
            <Link to="/list" data-ocid="nav.primary_button">
              List Free ✦
            </Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-white px-4 py-4 flex flex-col gap-3">
          <Link
            to="/directory"
            search={{}}
            data-ocid="nav.link"
            onClick={() => setMobileOpen(false)}
            className={`text-sm font-semibold py-2 transition-colors ${
              location.pathname === "/directory"
                ? "text-teal"
                : "text-foreground/70"
            }`}
          >
            Directory
          </Link>
          <Link
            to="/list"
            data-ocid="nav.link"
            onClick={() => setMobileOpen(false)}
            className={`text-sm font-semibold py-2 transition-colors ${
              location.pathname === "/list" ? "text-teal" : "text-foreground/70"
            }`}
          >
            List Your Profile
          </Link>
          <Button
            asChild
            size="sm"
            className="bg-teal hover:bg-teal-dark text-white font-semibold rounded-full w-full mt-1"
          >
            <Link to="/list" onClick={() => setMobileOpen(false)}>
              List Your Profile — Free
            </Link>
          </Button>
        </div>
      )}
    </nav>
  );
}
