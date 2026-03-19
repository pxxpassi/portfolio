// src/components/ui/MarqueeTicker.tsx
import { StarSmall } from "./Icons";

interface MarqueeTickerProps {
  items: string[];
  speed?: "slow" | "normal" | "fast";
  bgColor?: string;
  textColor?: string;
}

export default function MarqueeTicker({
  items,
  bgColor = "#1B3A5C",
  textColor = "#FAF6EF",
}: MarqueeTickerProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className="w-full overflow-hidden py-2.5 border-y-2 border-navy"
      style={{ background: bgColor }}
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-3 mx-4">
            <StarSmall size={10} className="fill-peach text-peach flex-shrink-0" />
            <span
              className="text-sm font-semibold tracking-wide"
              style={{ color: textColor, fontFamily: "var(--font-display)" }}
            >
              {item}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
