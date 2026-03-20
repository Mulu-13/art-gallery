import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeMode, getInitialTheme, toggleTheme } from "@/lib/theme";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [theme, setTheme] = useState(ThemeMode.LIGHT);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setTheme(getInitialTheme());
  }, []);

  const handleToggle = () => {
    setTheme((current) => toggleTheme(current));
  };

  const handleMobileMenu = () => {
    setMobileMenuOpen((open) => !open);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-12">
        <Link to="/" className="text-lg font-bold text-foreground">
          My Art Gallery
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <Button
            variant="outline"
            size="icon"
            onClick={handleToggle}
            aria-label={theme === ThemeMode.DARK ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === ThemeMode.DARK ? "☀️" : "🌙"}
          </Button>
        </div>

        <div className="md:hidden">
          <Button variant="outline" size="icon" onClick={handleMobileMenu} aria-label="Toggle menu">
            {isMobileMenuOpen ? "✕" : "☰"}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <button
            onClick={handleToggle}
            className="mt-3 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground hover:bg-muted/20"
          >
            {theme === ThemeMode.DARK ? "Switch to light mode" : "Switch to dark mode"}
          </button>
        </div>
      )}
    </nav>
  );
}
