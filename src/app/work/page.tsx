"use client";
// src/app/work/page.tsx
import { projects } from "@/lib/data";
import { StarSmall } from "@/components/ui/Icons";
import MarqueeTicker from "@/components/ui/MarqueeTicker";
import { Project } from "@/types";

const statusConfig: Record<Project["status"], { label: string; emoji: string; bg: string; desc: string }> = {
  successful: {
    label: "shipped ✅",
    emoji: "✅",
    bg: "#89C4E1",
    desc: "live & proud of it",
  },
  learning: {
    label: "a lesson 📚",
    emoji: "📚",
    bg: "#FDD5A8",
    desc: "built, learned, moved on",
  },
  ongoing: {
    label: "in progress 🚧",
    emoji: "🚧",
    bg: "#F4A96A",
    desc: "currently cooking",
  },
};

const tickerItems = [
  "shipped things",
  "broke things",
  "fixed things",
  "learned from everything",
  "would do it again",
];

export default function WorkPage() {
  const shipped = projects.filter((p) => p.status === "successful");
  const learning = projects.filter((p) => p.status === "learning");
  const ongoing = projects.filter((p) => p.status === "ongoing");

  const renderProjectCard = (project: Project, index: number) => {
    const status = statusConfig[project.status];

    return (
      <div
        key={project.id}
        className="rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 group"
        style={{
          background: index % 3 === 0 ? "#E3F2F9" : index % 3 === 1 ? "#FEECD3" : "#FAF6EF",
          border: "2.5px solid #1B3A5C",
          boxShadow: "4px 4px 0px #1B3A5C",
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3
            className="font-display text-xl leading-tight"
            style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
          >
            {project.title}
          </h3>
          <span
            className="flex-shrink-0 px-2 py-1 rounded-lg text-xs font-semibold"
            style={{
              background: status.bg,
              border: "2px solid #1B3A5C",
              boxShadow: "1.5px 1.5px 0px #1B3A5C",
              fontFamily: "var(--font-mono)",
              color: "#1B3A5C",
              whiteSpace: "nowrap",
            }}
          >
            {status.label}
          </span>
        </div>

        {/* Year */}
        <span
          className="text-xs mb-3 inline-block"
          style={{ fontFamily: "var(--font-mono)", color: "#4A7FA5" }}
        >
          {project.year}
        </span>

        {/* Description */}
        <p
          className="text-sm leading-relaxed mb-4"
          style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-lg text-xs"
              style={{
                background: "#1B3A5C",
                color: "#FAF6EF",
                fontFamily: "var(--font-mono)",
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all hover:scale-105"
              style={{
                background: "#FAF6EF",
                color: "#1B3A5C",
                border: "2px solid #1B3A5C",
                boxShadow: "2px 2px 0px #1B3A5C",
                fontFamily: "var(--font-mono)",
              }}
            >
              github ↗
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all hover:scale-105"
              style={{
                background: "#F4A96A",
                color: "#1B3A5C",
                border: "2px solid #1B3A5C",
                boxShadow: "2px 2px 0px #1B3A5C",
                fontFamily: "var(--font-mono)",
              }}
            >
              live site ↗
            </a>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="px-4 pt-10 pb-4">
        <div className="max-w-5xl mx-auto">
          <div
            className="rounded-3xl p-8 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #C5E3F0, #FEECD3)",
              border: "2.5px solid #1B3A5C",
              boxShadow: "6px 6px 0px #1B3A5C",
            }}
          >
            {[...Array(8)].map((_, i) => (
              <StarSmall
                key={i}
                size={10 + (i % 3) * 4}
                className="absolute fill-navy text-navy opacity-10"
                style={{ top: `${5 + (i * 23) % 80}%`, left: `${3 + (i * 37) % 92}%` }}
              />
            ))}
            <div className="relative z-10">
              <h1
                className="text-5xl md:text-6xl font-display mb-3"
                style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
              >
                my work ✨
              </h1>
              <p
                className="text-base max-w-lg leading-relaxed"
                style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
              >
                projects I&apos;m proud of, projects I learned from, and things still in the oven.
                all of them taught me something. 🍞
              </p>

              {/* Stats */}
              <div className="flex gap-4 mt-6 flex-wrap">
                {[
                  { label: "shipped", value: shipped.length, emoji: "🚀" },
                  { label: "learning", value: learning.length, emoji: "📚" },
                  { label: "ongoing", value: ongoing.length, emoji: "🚧" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="px-4 py-2 rounded-xl"
                    style={{
                      background: "#FAF6EF",
                      border: "2px solid #1B3A5C",
                      boxShadow: "2px 2px 0px #1B3A5C",
                    }}
                  >
                    <span
                      className="font-display text-xl"
                      style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
                    >
                      {stat.emoji} {stat.value}
                    </span>
                    <span
                      className="text-xs ml-1"
                      style={{ fontFamily: "var(--font-mono)", color: "#4A7FA5" }}
                    >
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeTicker items={tickerItems} />

      {/* Projects sections */}
      <section className="px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-14">

          {/* Shipped */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div
                className="px-4 py-2 rounded-xl"
                style={{ background: "#89C4E1", border: "2.5px solid #1B3A5C", boxShadow: "3px 3px 0px #1B3A5C" }}
              >
                <h2
                  className="font-display text-2xl"
                  style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
                >
                  ✅ shipped & proud
                </h2>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {shipped.map((p, i) => renderProjectCard(p, i))}
            </div>
          </div>

          {/* Ongoing */}
          {ongoing.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="px-4 py-2 rounded-xl"
                  style={{ background: "#F4A96A", border: "2.5px solid #1B3A5C", boxShadow: "3px 3px 0px #1B3A5C" }}
                >
                  <h2
                    className="font-display text-2xl"
                    style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
                  >
                    🚧 currently cooking
                  </h2>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                {ongoing.map((p, i) => renderProjectCard(p, i))}
              </div>
            </div>
          )}

          {/* Learning */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div
                className="px-4 py-2 rounded-xl"
                style={{ background: "#FDD5A8", border: "2.5px solid #1B3A5C", boxShadow: "3px 3px 0px #1B3A5C" }}
              >
                <h2
                  className="font-display text-2xl"
                  style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
                >
                  📚 lessons in disguise
                </h2>
              </div>
            </div>
            <p
              className="text-sm mb-5"
              style={{ fontFamily: "var(--font-body)", color: "#4A7FA5", fontStyle: "italic" }}
            >
              projects that didn&apos;t survive, but made me a better developer.
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              {learning.map((p, i) => renderProjectCard(p, i))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
