// src/components/layout/Footer.tsx
import { CatIcon, StarSmall, IceCreamIcon } from "@/components/ui/Icons";

export default function Footer() {
  return (
    <footer className="mt-20 pb-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div
          className="rounded-3xl p-8 text-center relative overflow-hidden"
          style={{
            background: "#1B3A5C",
            border: "2.5px solid #1B3A5C",
          }}
        >
          {/* Decorative stars */}
          {[...Array(8)].map((_, i) => (
            <StarSmall
              key={i}
              size={10 + (i % 3) * 4}
              className="absolute text-peach fill-peach opacity-40"
              // style={{
              //   top: `${10 + (i * 37) % 60}%`,
              //   left: `${5 + (i * 23) % 90}%`,
              //   animationDelay: `${i * 0.3}s`,
              // }}
            />
          ))}

          <div className="flex items-center justify-center gap-3 mb-3">
            <CatIcon size={32} />
            <span
              className="text-2xl font-display text-cream"
              style={{ fontFamily: "var(--font-display)" }}
            >
              purvi.dev
            </span>
            <IceCreamIcon size={28} />
          </div>

          <p
            className="text-sky-light text-sm mb-4"
            style={{ fontFamily: "var(--font-body)" }}
          >
            made with ✨ stars, 🐱 cat energy, and too much 🍦 ice cream
          </p>

          <div className="flex items-center justify-center gap-6 text-sm" style={{ fontFamily: "var(--font-mono)" }}>
            <a href="https://github.com/pxxpassi" target="_blank" rel="noopener noreferrer" className="text-peach-light hover:text-peach transition-colors">
              github
            </a>
            
            <span className="text-navy-light">·</span>
            <a href="https://www.linkedin.com/in/pxxpassi/" target="_blank" rel="noopener noreferrer" className="text-peach-light hover:text-peach transition-colors">
              linkedin
            </a>

            <span className="text-navy-light">·</span>
            <a href="https://in.pinterest.com/purvippassi/" target="_blank" rel="noopener noreferrer" className="text-peach-light hover:text-peach transition-colors">
              pinterest
            </a>
          </div>

          <p
            className="text-xs mt-4 opacity-50"
            style={{ fontFamily: "var(--font-mono)", color: "#89C4E1" }}
          >
            © 2026 Purvi Passi · all rights reserved · no fish were harmed 🐟
          </p>
        </div>
      </div>
    </footer>
  );
}
