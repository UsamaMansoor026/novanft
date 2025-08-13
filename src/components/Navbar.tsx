// src/components/Navbar.tsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggler";

const NavLink: React.FC<{
  to: string;
  label: string;
  onClick?: () => void;
}> = ({ to, label, onClick }) => {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        active
          ? "text-[var(--color-primary-start)]"
          : "text-[var(--color-body)] hover:text-[var(--color-primary-start)]"
      }`}
      aria-current={active ? "page" : undefined}
    >
      {label}
    </Link>
  );
};

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-[9999999] backdrop-blur-2xl"
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.02), transparent)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[70px]"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-lg font-semibold gradient-text select-none"
            >
              NovaNFT
            </Link>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex md:items-center md:gap-4">
            <div className="flex items-center gap-1">
              <NavLink to="/" label="Home" />
              <NavLink to="/about" label="About" />
              <NavLink to="/pricing" label="Pricing" />
            </div>
            <ThemeToggle />
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setOpen((v) => !v)}
              aria-controls="mobile-menu"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-start"
            >
              {/* simple hamburger / close icon */}
              {open ? (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${
            open ? "max-h-96" : "max-h-0"
          }`}
          // Note: using max-height transition for simple slide; for stricter accessibility add focus trap
        >
          <div className="pt-3 pb-4 space-y-1">
            <NavLink to="/" label="Home" onClick={() => setOpen(false)} />
            <NavLink to="/about" label="About" onClick={() => setOpen(false)} />
            <NavLink
              to="/pricing"
              label="Pricing"
              onClick={() => setOpen(false)}
            />
            <NavLink to="/docs" label="Docs" onClick={() => setOpen(false)} />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
