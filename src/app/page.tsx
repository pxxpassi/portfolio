"use client";
// src/app/page.tsx
import { CatIcon, StarIcon, IceCreamIcon, SunIcon, StarSmall } from "@/components/ui/Icons";
import MarqueeTicker from "@/components/ui/MarqueeTicker";
import StickerCard from "@/components/ui/StickerCard";

const tickerItems = [
  "full-stack dev",
  "cat person",
  "ice cream enthusiast",
  "star collector",
  "UI tinkerer",
  "sitcom rewatcher",
  "midnight coder",
  "plant killer (accidentally)",
];

const hobbies = [
  { emoji: "🎨", label: "digital art" },
  { emoji: "🎮", label: "cosy games" },
  { emoji: "📚", label: "reading" },
  { emoji: "🍜", label: "cooking" },
  { emoji: "🎵", label: "music" },
  { emoji: "🌿", label: "plants" },
  { emoji: "🐱", label: "cats" },
  { emoji: "🍦", label: "ice cream" },
];

const likes = [
  "perfectly rounded corners",
  "cats loafing on keyboards 🐱",
  "lo-fi music playlists 🎵",
  "blueberry anything 🫐",
  "git commits with good messages",
];

const dislikes = [
  "undefined is not a function 😭",
  "meetings that could be emails",
  "sans-serif fonts that look like Arial",
  "when the last ice cream is gone 🍦",
  "merge conflicts on Fridays",
  "flat design (give me shadows!!)",
  "unopened PRs for 2 weeks",
  "cold coffee ☕",
];

const sitcoms = [
  { title: "Schitt's Creek", note: "David Rose is my spirit animal" },
  { title: "The Good Place", note: "forkin' incredible" },
  { title: "Brooklyn Nine-Nine", note: "nine nine!!!" },
  { title: "Abbott Elementary", note: "peak comfort TV" },
  { title: "Parks & Rec", note: "Leslie Knope energy only" },
];

const techLikes = [
  { name: "Next.js", color: "#1B3A5C", bg: "#C5E3F0" },
  { name: "TypeScript", color: "#1B3A5C", bg: "#FDD5A8" },
  { name: "Tailwind CSS", color: "#1B3A5C", bg: "#89C4E1" },
  { name: "Figma", color: "#1B3A5C", bg: "#F4A96A" },
  { name: "Firebase", color: "#1B3A5C", bg: "#FEECD3" },
  { name: "Framer Motion", color: "#1B3A5C", bg: "#C5E3F0" },
  { name: "React", color: "#1B3A5C", bg: "#FDD5A8" },
  { name: "Node.js", color: "#1B3A5C", bg: "#E3F2F9" },
  { name: "PostgreSQL", color: "#1B3A5C", bg: "#F4A96A" },
  { name: "Vercel", color: "#FAF6EF", bg: "#1B3A5C" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 pt-12 pb-6 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          {/* Floating decorations */}
          <div className="absolute top-8 right-8 animate-float-slow opacity-60">
            <StarIcon size={48} />
          </div>
          <div className="absolute top-24 left-4 animate-float opacity-40">
            <IceCreamIcon size={36} />
          </div>
          <div className="absolute bottom-16 right-16 animate-float-fast opacity-30">
            <SunIcon size={32} />
          </div>

          {/* Sticker cluster - hero card */}
          <div
            className="rounded-3xl p-8 md:p-12 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #FEECD3 0%, #E3F2F9 100%)",
              border: "2.5px solid #1B3A5C",
              boxShadow: "6px 6px 0px #1B3A5C",
            }}
          >
            {/* Background stars */}
            {[...Array(12)].map((_, i) => (
              <StarSmall
                key={i}
                size={8 + (i % 4) * 3}
                className="absolute fill-peach text-peach opacity-30"
                // style={{
                //   top: `${5 + (i * 19) % 85}%`,
                //   left: `${3 + (i * 31) % 94}%`,
                //   animationDelay: `${i * 0.4}s`,
                // }}
              />
            ))}

            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
              {/* Avatar / cat illustration */}
              <div className="flex-shrink-0">
                <div
                  className="w-32 h-32 md:w-40 md:h-40 rounded-2xl flex items-center justify-center relative"
                  style={{
                    background: "#F4A96A",
                    border: "2.5px solid #1B3A5C",
                    boxShadow: "4px 4px 0px #1B3A5C",
                  }}
                >
                  <CatIcon size={80} />
                  {/* Badge */}
                  <div
                    className="absolute -top-3 -right-3 rounded-full w-8 h-8 flex items-center justify-center text-sm"
                    style={{
                      background: "#89C4E1",
                      border: "2px solid #1B3A5C",
                      boxShadow: "2px 2px 0px #1B3A5C",
                    }}
                  >
                    ⭐
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start mb-1">
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: "#89C4E1",
                      border: "2px solid #1B3A5C",
                      fontFamily: "var(--font-mono)",
                      color: "#1B3A5C",
                      boxShadow: "2px 2px 0px #1B3A5C",
                    }}
                  >
                    available for work ✨
                  </span>
                </div>

                <h1
                  className="text-5xl md:text-6xl font-display mb-2"
                  style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
                >
                  hi, i&apos;m yuki!
                </h1>

                <p
                  className="text-lg md:text-xl mb-4"
                  style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
                >
                  full-stack developer · cat person · ice cream connoisseur
                </p>

                <p
                  className="text-base leading-relaxed max-w-lg"
                  style={{ fontFamily: "var(--font-body)", color: "#1B3A5C" }}
                >
                  I build things for the internet that are (hopefully) useful and definitely cute.
                  Based in Tokyo 🗼, fueled by matcha and star-shaped snacks. I care deeply about
                  design, accessibility, and code that reads like a good story.
                </p>

                <div className="flex gap-3 mt-6 flex-wrap justify-center md:justify-start">
                  <a
                    href="/work"
                    className="btn-bouncy px-6 py-2.5 rounded-xl font-semibold text-sm"
                    style={{
                      background: "#1B3A5C",
                      color: "#FAF6EF",
                      fontFamily: "var(--font-body)",
                      border: "2px solid #1B3A5C",
                      boxShadow: "3px 3px 0px #F4A96A",
                    }}
                  >
                    see my work ✨
                  </a>
                  <a
                    href="/connect"
                    className="btn-bouncy px-6 py-2.5 rounded-xl font-semibold text-sm"
                    style={{
                      background: "#F4A96A",
                      color: "#1B3A5C",
                      fontFamily: "var(--font-body)",
                      border: "2px solid #1B3A5C",
                      boxShadow: "3px 3px 0px #1B3A5C",
                    }}
                  >
                    say hello 💌
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <MarqueeTicker items={tickerItems} />

      {/* About / Background */}
      <section className="px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <h2
              className="text-3xl font-display"
              style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
            >
              a lil about me
            </h2>
            <span className="text-2xl animate-bounce-slow">🌟</span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <StickerCard bg="#E3F2F9">
              <h3
                className="text-lg font-display mb-3 flex items-center gap-2"
                style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
              >
                🗂️ background
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
              >
                CS grad from the University of Tokyo. I fell in love with coding when I was 17
                and built a terrible website for my pet fish. Since then I&apos;ve levelled up
                (the fish site was replaced). I&apos;ve interned at startups, shipped real products,
                broken real things, and learned from every single mistake.
              </p>
              <p
                className="text-sm leading-relaxed mt-3"
                style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
              >
                I specialise in full-stack web development with a strong eye for design —
                because I believe beautiful software and functional software are the same thing.
              </p>
            </StickerCard>

            <StickerCard bg="#FEECD3">
              <h3
                className="text-lg font-display mb-3 flex items-center gap-2"
                style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
              >
                🎯 hobbies
              </h3>
              <div className="flex flex-wrap gap-2">
                {hobbies.map((h) => (
                  <span
                    key={h.label}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold sticker-hover"
                    style={{
                      background: "#FAF6EF",
                      border: "2px solid #1B3A5C",
                      boxShadow: "2px 2px 0px #1B3A5C",
                      fontFamily: "var(--font-body)",
                      color: "#1B3A5C",
                    }}
                  >
                    {h.emoji} {h.label}
                  </span>
                ))}
              </div>
            </StickerCard>
          </div>
        </div>
      </section>

      {/* Likes & Dislikes */}
      <section className="px-4 py-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Likes */}
            <StickerCard bg="#FAF6EF" rotate={-0.5}>
              <h3
                className="text-xl font-display mb-4 flex items-center gap-2"
                style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
              >
                things i love 💛
              </h3>
              <ul className="space-y-2">
                {likes.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm"
                    style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
                  >
                    <StarSmall size={12} className="fill-peach text-peach mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </StickerCard>

            {/* Dislikes */}
            <StickerCard bg="#FAF6EF" rotate={0.5}>
              <h3
                className="text-xl font-display mb-4 flex items-center gap-2"
                style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
              >
                not my thing 🫠
              </h3>
              <ul className="space-y-2">
                {dislikes.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm"
                    style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
                  >
                    <span className="text-xs mt-0.5 flex-shrink-0">✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </StickerCard>
          </div>
        </div>
      </section>

      {/* Sitcoms */}
      <section className="px-4 py-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <h2
              className="text-3xl font-display"
              style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
            >
              currently rewatching
            </h2>
            <span className="text-2xl">📺</span>
          </div>

          <div className="flex flex-wrap gap-4">
            {sitcoms.map((show, i) => (
              <div
                key={show.title}
                className="px-4 py-3 rounded-2xl sticker-hover"
                style={{
                  background: i % 2 === 0 ? "#89C4E1" : "#F4A96A",
                  border: "2.5px solid #1B3A5C",
                  boxShadow: "3px 3px 0px #1B3A5C",
                  transform: `rotate(${(i % 3 - 1) * 1.5}deg)`,
                }}
              >
                <p
                  className="font-display text-base"
                  style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
                >
                  {show.title}
                </p>
                <p
                  className="text-xs mt-0.5 italic"
                  style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
                >
                  {show.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech likes */}
      <section className="px-4 py-10">
        <div className="max-w-5xl mx-auto">
          <div
            className="rounded-3xl p-8 relative overflow-hidden"
            style={{
              background: "#1B3A5C",
              border: "2.5px solid #1B3A5C",
              boxShadow: "6px 6px 0px #F4A96A",
            }}
          >
            {[...Array(6)].map((_, i) => (
              <StarSmall
                key={i}
                size={12 + (i % 3) * 4}
                className="absolute fill-peach text-peach opacity-20"
                //style={{ top: `${10 + (i * 29) % 70}%`, left: `${5 + (i * 37) % 90}%` }}
              />
            ))}

            <h2
              className="text-3xl font-display mb-6 relative z-10"
              style={{ fontFamily: "var(--font-display)", color: "#FAF6EF" }}
            >
              tech i vibe with 💻
            </h2>

            <div className="flex flex-wrap gap-3 relative z-10">
              {techLikes.map((tech) => (
                <span
                  key={tech.name}
                  className="px-4 py-2 rounded-xl text-sm font-semibold sticker-hover cursor-default"
                  style={{
                    background: tech.bg,
                    color: tech.color,
                    border: "2px solid",
                    borderColor: tech.color === "#FAF6EF" ? "#89C4E1" : "#1B3A5C",
                    boxShadow: tech.color === "#FAF6EF" ? "2px 2px 0px #89C4E1" : "2px 2px 0px #1B3A5C",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
