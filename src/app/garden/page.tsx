"use client";
// src/app/garden/page.tsx
import { gardenMilestones } from "@/lib/data";
import {
  PlantSprout,
  PlantFlower,
  PlantTree,
  PlantMushroom,
  PlantSucculent,
  GardenIcon,
} from "@/components/ui/Icons";
import MarqueeTicker from "@/components/ui/MarqueeTicker";
import { GardenMilestone } from "@/types";

const plantMap = {
  sprout: PlantSprout,
  flower: PlantFlower,
  tree: PlantTree,
  mushroom: PlantMushroom,
  succulent: PlantSucculent,
};

const categoryColors: Record<
  GardenMilestone["category"],
  { bg: string; label: string }
> = {
  personal: { bg: "#FDD5A8", label: "personal" },
  professional: { bg: "#89C4E1", label: "professional" },
  technical: { bg: "#C5E3F0", label: "technical" },
  creative: { bg: "#F4A96A", label: "creative" },
};

const tickerItems = [
  "small wins matter",
  "every sprout becomes a garden",
  "growth is not linear",
  "celebrate the tiny things",
  "roots before branches",
];

export default function GardenPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="px-4 pt-10 pb-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-3xl animate-bounce-slow"><GardenIcon size={30}/></span>
            <h1
              className="text-5xl md:text-6xl font-display"
              style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
            >
              my garden
            </h1>
            <span className="text-3xl animate-float"><GardenIcon size={30}/></span>
          </div>
          <p
            className="text-base max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
          >
            a timeline of little victories - personal, professional, technical,
            and everything in between. every plant here is a moment that
            mattered.
          </p>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 justify-center mt-6">
            {Object.entries(categoryColors).map(([cat, { bg, label }]) => (
              <span
                key={cat}
                className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{
                  background: bg,
                  border: "2px solid #1B3A5C",
                  boxShadow: "2px 2px 0px #1B3A5C",
                  fontFamily: "var(--font-mono)",
                  color: "#1B3A5C",
                }}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* <MarqueeTicker
        items={tickerItems}
        bgColor="#89C4E1"
        textColor="#1B3A5C"
      /> */}

      {/* Timeline */}
      <section className="px-4 py-12">
        <div className="max-w-3xl mx-auto relative">
          {/* Center line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
            style={{
              background:
                "linear-gradient(to bottom, #F4A96A, #89C4E1, #F4A96A)",
              opacity: 0.6,
            }}
          />

          <div className="space-y-12">
            {gardenMilestones.map((milestone, index) => {
              const PlantComponent = plantMap[milestone.plant];
              const catStyle = categoryColors[milestone.category];
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={milestone.id}
                  className={`relative flex items-center gap-4 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
                >
                  {/* Card */}
                  <div
                    className={`w-[calc(50%-2.5rem)] rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 ${isLeft ? "text-right" : "text-left"}`}
                    style={{
                      background: catStyle.bg,
                      border: "2.5px solid #1B3A5C",
                      boxShadow: isLeft
                        ? "4px 4px 0px #1B3A5C"
                        : "-4px 4px 0px #1B3A5C",
                    }}
                  >
                    <div
                      className={`flex items-center gap-2 mb-2 ${isLeft ? "justify-end" : "justify-start"}`}
                    >
                      <span
                        className="text-xs font-mono px-2 py-0.5 rounded-full"
                        style={{
                          background: "#FAF6EF",
                          border: "1.5px solid #1B3A5C",
                          fontFamily: "var(--font-mono)",
                          color: "#1B3A5C",
                        }}
                      >
                        {milestone.date}
                      </span>
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{
                          background: "#1B3A5C",
                          color: "#FAF6EF",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        {catStyle.label}
                      </span>
                    </div>

                    <h3
                      className="font-display text-lg mb-1"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "#1B3A5C",
                      }}
                    >
                      {milestone.emoji} {milestone.title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "#2C5282",
                      }}
                    >
                      {milestone.description}
                    </p>
                  </div>

                  {/* Center plant node */}
                  <div className="absolute left-1/2 -translate-x-1/2 z-10">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center animate-float-slow"
                      style={{
                        background: "#FAF6EF",
                        border: "2.5px solid #1B3A5C",
                        boxShadow: "3px 3px 0px #1B3A5C",
                        animationDelay: `${index * 0.2}s`,
                      }}
                    >
                      <PlantComponent size={36} />
                    </div>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="w-[calc(50%-2.5rem)]" />
                </div>
              );
            })}
          </div>

          {/* End of timeline */}
          <div className="flex justify-center mt-12">
            <div
              className="px-6 py-3 rounded-2xl text-center"
              style={{
                background: "#F4A96A",
                border: "2.5px solid #1B3A5C",
                boxShadow: "4px 4px 0px #1B3A5C",
              }}
            >
              <p
                className="font-display text-base"
                style={{ fontFamily: "var(--font-display)", color: "#1B3A5C" }}
              >
                🌱 still growing...
              </p>
              <p
                className="text-xs mt-1"
                style={{ fontFamily: "var(--font-body)", color: "#2C5282" }}
              >
                more milestones in the making
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
