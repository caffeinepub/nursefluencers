import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined"
      ? window.location.hostname
      : "nursefluencers.com",
  );

  return (
    <footer className="bg-foreground text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center shrink-0">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  role="img"
                  aria-label="NurseFluencers"
                >
                  <path
                    d="M9 2C6 2 3.5 4 3.5 7c0 2.5 1.5 4.5 3.5 5.5V15h4v-2.5c2-1 3.5-3 3.5-5.5C14.5 4 12 2 9 2z"
                    fill="white"
                  />
                </svg>
              </div>
              <span className="font-extrabold text-lg text-white">
                NurseFluencers
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              A free directory for nurse content creators — amplifying the most
              trusted voices in healthcare.
            </p>
            <p className="text-xs text-white/40 mt-3">
              NurseFluencers is part of the{" "}
              <span className="text-teal font-semibold">
                Nursemble ecosystem
              </span>
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-bold text-white/80 uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-sm text-white/60 hover:text-teal transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/directory"
                  search={{}}
                  className="text-sm text-white/60 hover:text-teal transition-colors"
                >
                  Creator Directory
                </Link>
              </li>
              <li>
                <Link
                  to="/list"
                  className="text-sm text-white/60 hover:text-teal transition-colors"
                >
                  List Your Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Crisis line */}
          <div>
            <div className="bg-white/10 rounded-xl p-4 border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <Phone size={16} className="text-teal shrink-0" />
                <h4 className="text-sm font-bold text-white">
                  Mental Health Resources
                </h4>
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                If you or someone you know is in crisis, call or text{" "}
                <a
                  href="tel:988"
                  className="font-bold text-teal hover:underline"
                >
                  988
                </a>{" "}
                — Suicide &amp; Crisis Lifeline. Available 24/7.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/40">
          <span>© {year} NurseFluencers. All rights reserved.</span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-teal transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
