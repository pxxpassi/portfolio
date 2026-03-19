// src/components/ui/StickerCard.tsx
import clsx from "clsx";
import { ReactNode } from "react";

interface StickerCardProps {
  children: ReactNode;
  className?: string;
  bg?: string;
  rotate?: number;
  hover?: boolean;
}

export default function StickerCard({
  children,
  className = "",
  bg = "#FFFDF8",
  rotate = 0,
  hover = true,
}: StickerCardProps) {
  return (
    <div
      className={clsx(
        "rounded-2xl p-5 border-2 border-navy",
        hover && "transition-all duration-200 hover:-translate-y-1 hover:shadow-sticker-lg cursor-pointer",
        className
      )}
      style={{
        background: bg,
        boxShadow: "4px 4px 0px #1B3A5C",
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
      }}
    >
      {children}
    </div>
  );
}
