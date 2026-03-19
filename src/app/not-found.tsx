// src/app/not-found.tsx
import Link from "next/link";
import { CatIcon, StarIcon } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="animate-float mb-6">
        <CatIcon size={80} />
      </div>
      <h1
        className="text-7xl font-display mb-2"
        style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
      >
        404
      </h1>
      <p
        className="text-xl font-display mb-2"
        style={{ fontFamily: "var(--font-display)", color: "#2C5282" }}
      >
        mochi knocked this page off the table 🐱
      </p>
      <p
        className="text-sm mb-8 max-w-xs"
        style={{ fontFamily: "var(--font-body)", color: "#4A7FA5" }}
      >
        whatever you were looking for, it&apos;s gone now. she has no regrets.
      </p>
      <Link
        href="/"
        className="btn-bouncy px-8 py-3 rounded-xl font-semibold"
        style={{
          background: "#F4A96A",
          color: "#1B3A5C",
          border: "2.5px solid #1B3A5C",
          boxShadow: "4px 4px 0px #1B3A5C",
          fontFamily: "var(--font-display)",
          fontSize: "16px",
        }}
      >
        ⭐ go home
      </Link>

      {/* decorative stars */}
      <div className="absolute top-40 left-10 animate-twinkle opacity-40">
        <StarIcon size={32} />
      </div>
      <div className="absolute bottom-40 right-10 animate-float-slow opacity-30">
        <StarIcon size={24} />
      </div>
    </div>
  );
}
