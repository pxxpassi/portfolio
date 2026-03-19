"use client";
// src/components/layout/Navbar.tsx
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CatIcon,
  ConnectIcon,
  GardenIcon,
  HomeIcon,
  WorkIcon,
} from "@/components/ui/Icons";
import clsx from "clsx";

const navItems = [
  {
    label: "home",
    href: "/",
    emoji: <HomeIcon size={20} />,
  },
  {
    label: "garden",
    href: "/garden",
    emoji: <GardenIcon size={20} />,
  },
  {
    label: "work",
    href: "/work",
    emoji: <WorkIcon size={20} />,
  },
  {
    label: "connect w me",
    href: "/connect",
    emoji: <ConnectIcon size={20} />,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <div className="max-w-5xl mx-auto">
        <div
          className="flex items-center justify-between rounded-2xl px-5 py-3"
          style={{
            background: "rgba(250, 246, 239, 0.92)",
            backdropFilter: "blur(12px)",
            border: "2.5px solid #1B3A5C",
            boxShadow: "4px 4px 0px #1B3A5C",
          }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="animate-wiggle">
              <CatIcon size={36} />
            </div>
            <span
              className="text-xl font-display text-navy"
              style={{ fontFamily: "var(--font-display)" }}
            >
              purvi.dev
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "relative px-4 py-2 rounded-xl font-body font-600 text-sm transition-all duration-150 flex items-center gap-1",
                    "hover:scale-105 active:scale-95",
                    isActive
                      ? "bg-navy text-cream border-2 border-navy shadow-sticker-sm"
                      : "text-navy hover:bg-peach-pale border-2 border-transparent hover:border-navy",
                  )}
                  style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}
                >
                  <span className="mr-1">{item.emoji}</span>
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg border-2 border-navy"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={clsx(
                "block w-5 h-0.5 bg-navy transition-all",
                menuOpen && "rotate-45 translate-y-2",
              )}
            />
            <span
              className={clsx(
                "block w-5 h-0.5 bg-navy transition-all",
                menuOpen && "opacity-0",
              )}
            />
            <span
              className={clsx(
                "block w-5 h-0.5 bg-navy transition-all",
                menuOpen && "-rotate-45 -translate-y-2",
              )}
            />
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div
            className="md:hidden mt-2 rounded-2xl p-3 flex flex-col gap-1"
            style={{
              background: "rgba(250, 246, 239, 0.97)",
              backdropFilter: "blur(12px)",
              border: "2.5px solid #1B3A5C",
              boxShadow: "4px 4px 0px #1B3A5C",
            }}
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={clsx(
                  "px-4 py-3 rounded-xl font-body font-semibold text-sm",
                  pathname === item.href
                    ? "bg-navy text-cream"
                    : "text-navy hover:bg-peach-pale",
                )}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {item.emoji} {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
