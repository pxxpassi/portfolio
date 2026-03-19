// src/components/ui/Icons.tsx
// All icons hand-crafted in the sticker/kawaii style matching the portfolio theme.
// Nav icons: HomeIcon, GardenIcon, WorkIcon, ConnectIcon
// Social icons: GithubIcon, LinkedInIcon, TwitterIcon, PinterestIcon, WebsiteIcon, InstagramIcon, EmailIcon, ReadCVIcon
// Decorative: CatIcon, StarIcon, StarSmall, IceCreamIcon, FishbowlIcon, SunIcon, MoonIcon, HeartIcon, SparkleIcon
// Plant icons: PlantSprout, PlantFlower, PlantTree, PlantMushroom, PlantSucculent
import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

export const CatIcon = ({ className = "", size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <ellipse cx="40" cy="48" rx="26" ry="22" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2.5"/>
    <polygon points="14,34 22,14 30,34" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2.5" strokeLinejoin="round"/>
    <polygon points="66,34 58,14 50,34" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2.5" strokeLinejoin="round"/>
    <circle cx="31" cy="46" r="4" fill="#1B3A5C"/>
    <circle cx="49" cy="46" r="4" fill="#1B3A5C"/>
    <circle cx="32.5" cy="44.5" r="1.5" fill="white"/>
    <circle cx="50.5" cy="44.5" r="1.5" fill="white"/>
    <ellipse cx="40" cy="54" rx="4" ry="3" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="1.5"/>
    <line x1="40" y1="54" x2="40" y2="57" stroke="#1B3A5C" strokeWidth="1.5"/>
    <line x1="38" y1="55.5" x2="36" y2="55.5" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="42" y1="55.5" x2="44" y2="55.5" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="24" y1="52" x2="14" y2="50" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="24" y1="54" x2="13" y2="54" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="24" y1="56" x2="14" y2="58" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="56" y1="52" x2="66" y2="50" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="56" y1="54" x2="67" y2="54" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="56" y1="56" x2="66" y2="58" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const StarIcon = ({ className = "", size = 32 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <polygon
      points="30,5 37,22 56,22 41,34 47,52 30,41 13,52 19,34 4,22 23,22"
      fill="#F4A96A"
      stroke="#1B3A5C"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="30" cy="28" r="4" fill="#1B3A5C"/>
  </svg>
);

export const IceCreamIcon = ({ className = "", size = 48 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="32" y="58" width="16" height="32" rx="6" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="2.5"/>
    <ellipse cx="40" cy="42" rx="24" ry="20" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="2.5"/>
    <ellipse cx="40" cy="26" rx="18" ry="16" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2.5"/>
    <ellipse cx="40" cy="14" rx="12" ry="11" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="2.5"/>
    <circle cx="44" cy="8" r="3" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
    <circle cx="28" cy="38" r="3" fill="white" opacity="0.6"/>
    <circle cx="50" cy="32" r="2" fill="white" opacity="0.5"/>
  </svg>
);

export const FishbowlIcon = ({ className = "", size = 48 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <ellipse cx="40" cy="48" rx="28" ry="24" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="2.5"/>
    <ellipse cx="40" cy="24" rx="20" ry="10" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="2.5"/>
    <path d="M 25 52 Q 30 45 36 50 Q 40 54 44 50 Q 50 45 55 52" stroke="#F4A96A" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <ellipse cx="36" cy="50" rx="6" ry="4" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
    <circle cx="34.5" cy="49" r="1.5" fill="#1B3A5C"/>
    <ellipse cx="30" cy="36" rx="4" ry="3" fill="white" opacity="0.4"/>
  </svg>
);

export const SunIcon = ({ className = "", size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="30" cy="30" r="14" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2"/>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <line
        key={i}
        x1={30 + 17 * Math.cos((angle * Math.PI) / 180)}
        y1={30 + 17 * Math.sin((angle * Math.PI) / 180)}
        x2={30 + 24 * Math.cos((angle * Math.PI) / 180)}
        y2={30 + 24 * Math.sin((angle * Math.PI) / 180)}
        stroke="#1B3A5C"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    ))}
    <circle cx="26" cy="28" r="2" fill="#1B3A5C"/>
    <circle cx="34" cy="28" r="2" fill="#1B3A5C"/>
    <path d="M 26 34 Q 30 38 34 34" stroke="#1B3A5C" strokeWidth="2" fill="none" strokeLinecap="round"/>
  </svg>
);

export const PlantSprout = ({ className = "", size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="26" y="45" width="8" height="20" rx="3" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2"/>
    <ellipse cx="30" cy="38" rx="12" ry="14" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="2"/>
    <path d="M30 46 Q30 35 30 28" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M30 38 Q20 32 16 24" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M30 38 Q40 32 44 24" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <ellipse cx="16" cy="22" rx="8" ry="6" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5" transform="rotate(-20 16 22)"/>
    <ellipse cx="44" cy="22" rx="8" ry="6" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="1.5" transform="rotate(20 44 22)"/>
  </svg>
);

export const PlantFlower = ({ className = "", size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="27" y="42" width="6" height="22" rx="3" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="2"/>
    <circle cx="30" cy="24" r="8" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2"/>
    {[0, 60, 120, 180, 240, 300].map((angle, i) => (
      <ellipse
        key={i}
        cx={30 + 14 * Math.cos((angle * Math.PI) / 180)}
        cy={24 + 14 * Math.sin((angle * Math.PI) / 180)}
        rx="7"
        ry="5"
        fill="#FDD5A8"
        stroke="#1B3A5C"
        strokeWidth="1.5"
        transform={`rotate(${angle} ${30 + 14 * Math.cos((angle * Math.PI) / 180)} ${24 + 14 * Math.sin((angle * Math.PI) / 180)})`}
      />
    ))}
    <circle cx="30" cy="24" r="6" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2"/>
    <circle cx="28" cy="22" r="1.5" fill="#1B3A5C"/>
    <circle cx="32" cy="22" r="1.5" fill="#1B3A5C"/>
    <path d="M28 26 Q30 28 32 26" stroke="#1B3A5C" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
  </svg>
);

export const PlantTree = ({ className = "", size = 48 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 70 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="31" y="56" width="8" height="20" rx="3" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2"/>
    <polygon points="35,6 58,56 12,56" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="2.5" strokeLinejoin="round"/>
    <polygon points="35,18 54,52 16,52" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="2" strokeLinejoin="round"/>
    <circle cx="28" cy="32" r="3" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
    <circle cx="42" cy="38" r="3" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="1.5"/>
    <circle cx="35" cy="24" r="2" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
  </svg>
);

export const PlantMushroom = ({ className = "", size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="24" y="40" width="12" height="24" rx="6" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="2"/>
    <path d="M8 40 Q8 10 30 10 Q52 10 52 40 Z" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2.5"/>
    <circle cx="22" cy="28" r="5" fill="white" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.8"/>
    <circle cx="36" cy="22" r="4" fill="white" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.8"/>
    <circle cx="42" cy="34" r="4" fill="white" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.8"/>
  </svg>
);

export const PlantSucculent = ({ className = "", size = 40 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <ellipse cx="30" cy="52" rx="18" ry="6" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2"/>
    <ellipse cx="30" cy="40" rx="14" ry="16" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="2"/>
    <ellipse cx="14" cy="38" rx="8" ry="10" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="1.5" transform="rotate(-20 14 38)"/>
    <ellipse cx="46" cy="38" rx="8" ry="10" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="1.5" transform="rotate(20 46 38)"/>
    <path d="M22 28 Q30 22 38 28 Q30 26 22 28" stroke="#1B3A5C" strokeWidth="1.5" fill="none"/>
    <path d="M22 34 Q30 28 38 34" stroke="#1B3A5C" strokeWidth="1.5" fill="none"/>
  </svg>
);

export const StarSmall = ({ className = "", size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <polygon points="10,2 12,8 18,8 13,12 15,18 10,14 5,18 7,12 2,8 8,8" fill="currentColor"/>
  </svg>
);

// ─────────────────────────────────────────────
// NAV ICONS — sticker / kawaii illustrated style
// ─────────────────────────────────────────────

/** Home — a cute little house with a star on the roof */
export const HomeIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* chimney */}
    <rect x="36" y="10" width="6" height="10" rx="2" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="2"/>
    {/* roof */}
    <polygon points="28,6 50,26 6,26" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* body */}
    <rect x="10" y="24" width="36" height="24" rx="4" fill="#FFFDF8" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* door */}
    <rect x="22" y="34" width="12" height="14" rx="3" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="2"/>
    {/* door knob */}
    <circle cx="31" cy="42" r="1.5" fill="#1B3A5C"/>
    {/* left window */}
    <rect x="13" y="28" width="7" height="7" rx="2" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="1.5"/>
    <line x1="16.5" y1="28" x2="16.5" y2="35" stroke="#1B3A5C" strokeWidth="1"/>
    <line x1="13" y1="31.5" x2="20" y2="31.5" stroke="#1B3A5C" strokeWidth="1"/>
    {/* right window */}
    <rect x="36" y="28" width="7" height="7" rx="2" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="1.5"/>
    <line x1="39.5" y1="28" x2="39.5" y2="35" stroke="#1B3A5C" strokeWidth="1"/>
    <line x1="36" y1="31.5" x2="43" y2="31.5" stroke="#1B3A5C" strokeWidth="1"/>
    {/* star on roof peak */}
    <polygon points="28,2 29.2,5.5 33,5.5 30.2,7.8 31.2,11.2 28,9 24.8,11.2 25.8,7.8 23,5.5 26.8,5.5" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1"/>
  </svg>
);

/** Garden — a little potted plant with a face */
export const GardenIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* pot */}
    <path d="M16 38 L18 52 Q28 55 38 52 L40 38 Z" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2.5" strokeLinejoin="round"/>
    <rect x="13" y="34" width="30" height="7" rx="3" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* soil */}
    <ellipse cx="28" cy="34" rx="13" ry="4" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="1.5"/>
    {/* stem */}
    <path d="M28 34 Q28 22 28 16" stroke="#1B3A5C" strokeWidth="2" strokeLinecap="round"/>
    {/* left leaf */}
    <path d="M28 26 Q18 20 16 12" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <ellipse cx="16" cy="11" rx="7" ry="5" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="1.5" transform="rotate(-25 16 11)"/>
    {/* right leaf */}
    <path d="M28 22 Q38 16 40 8" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round"/>
    <ellipse cx="40" cy="7" rx="7" ry="5" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="1.5" transform="rotate(25 40 7)"/>
    {/* flower head */}
    <circle cx="28" cy="13" r="6" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2"/>
    {/* petals */}
    {[0,72,144,216,288].map((a,i)=>(
      <ellipse key={i}
        cx={28+10*Math.cos((a-90)*Math.PI/180)}
        cy={13+10*Math.sin((a-90)*Math.PI/180)}
        rx="4" ry="3"
        fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="1.5"
        transform={`rotate(${a} ${28+10*Math.cos((a-90)*Math.PI/180)} ${13+10*Math.sin((a-90)*Math.PI/180)})`}
      />
    ))}
    <circle cx="28" cy="13" r="5" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
    {/* flower face */}
    <circle cx="26" cy="12" r="1.2" fill="#1B3A5C"/>
    <circle cx="30" cy="12" r="1.2" fill="#1B3A5C"/>
    <path d="M26 15 Q28 17 30 15" stroke="#1B3A5C" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
  </svg>
);

/** Work — a little laptop with a star on screen */
export const WorkIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* base */}
    <rect x="4" y="40" width="48" height="8" rx="4" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* hinge bump */}
    <rect x="22" y="38" width="12" height="4" rx="2" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
    {/* screen body */}
    <rect x="8" y="10" width="40" height="30" rx="5" fill="#1B3A5C" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* screen surface */}
    <rect x="10" y="12" width="36" height="26" rx="3" fill="#C5E3F0"/>
    {/* star on screen */}
    <polygon points="28,17 30,22 36,22 31,26 33,31 28,28 23,31 25,26 20,22 26,22" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.2" strokeLinejoin="round"/>
    {/* code lines */}
    <rect x="13" y="32" width="8" height="2" rx="1" fill="#89C4E1" opacity="0.7"/>
    <rect x="23" y="32" width="12" height="2" rx="1" fill="#FDD5A8" opacity="0.7"/>
    <rect x="37" y="32" width="6" height="2" rx="1" fill="#89C4E1" opacity="0.7"/>
    {/* camera dot */}
    <circle cx="28" cy="11" r="1.5" fill="#89C4E1"/>
  </svg>
);

/** Connect — an envelope with a heart and stars */
export const ConnectIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* envelope body */}
    <rect x="4" y="14" width="48" height="34" rx="6" fill="#FFFDF8" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* flap closed */}
    <path d="M4 20 L28 34 L52 20" stroke="#1B3A5C" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
    {/* envelope top fold */}
    <path d="M4 14 L28 30 L52 14" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* heart */}
    <path d="M28 38 C28 38 20 32 20 27 C20 24 22.5 22 25 23.5 C26.2 24.3 27.2 25.2 28 26 C28.8 25.2 29.8 24.3 31 23.5 C33.5 22 36 24 36 27 C36 32 28 38 28 38 Z" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
    {/* star top-right */}
    <polygon points="46,8 47,11 50,11 47.5,13 48.5,16 46,14.5 43.5,16 44.5,13 42,11 45,11" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1"/>
    {/* star top-left */}
    <polygon points="10,6 11,9 14,9 11.5,11 12.5,14 10,12.5 7.5,14 8.5,11 6,9 9,9" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="1"/>
  </svg>
);

// ─────────────────────────────────────────────
// SOCIAL / LINK ICONS — matching sticker style
// ─────────────────────────────────────────────

/** GitHub — octocat-inspired cute creature */
export const GithubIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* body */}
    <ellipse cx="28" cy="28" rx="22" ry="22" fill="#1B3A5C" stroke="#1B3A5C" strokeWidth="2"/>
    {/* octocat head */}
    <ellipse cx="28" cy="24" rx="12" ry="11" fill="#FFFDF8"/>
    {/* ears */}
    <polygon points="18,17 16,10 23,16" fill="#FFFDF8"/>
    <polygon points="38,17 40,10 33,16" fill="#FFFDF8"/>
    {/* eyes */}
    <circle cx="24" cy="23" r="2.5" fill="#1B3A5C"/>
    <circle cx="32" cy="23" r="2.5" fill="#1B3A5C"/>
    <circle cx="24.8" cy="22.2" r="1" fill="white"/>
    <circle cx="32.8" cy="22.2" r="1" fill="white"/>
    {/* nose */}
    <ellipse cx="28" cy="27" rx="2.5" ry="1.8" fill="#C5E3F0"/>
    {/* tentacles / legs */}
    <path d="M18 33 Q14 38 16 44" stroke="#FFFDF8" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M22 35 Q20 42 22 48" stroke="#FFFDF8" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M28 36 Q28 43 28 49" stroke="#FFFDF8" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M34 35 Q36 42 34 48" stroke="#FFFDF8" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M38 33 Q42 38 40 44" stroke="#FFFDF8" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  </svg>
);

/** LinkedIn — little briefcase with a star */
export const LinkedInIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* background badge */}
    <rect x="4" y="4" width="48" height="48" rx="12" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* briefcase body */}
    <rect x="12" y="24" width="32" height="22" rx="4" fill="#FFFDF8" stroke="#1B3A5C" strokeWidth="2"/>
    {/* briefcase handle */}
    <path d="M21 24 L21 20 Q21 16 28 16 Q35 16 35 20 L35 24" stroke="#1B3A5C" strokeWidth="2" fill="none"/>
    {/* centre band */}
    <rect x="12" y="30" width="32" height="4" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="1"/>
    {/* star on case */}
    <polygon points="28,27 29.2,30.5 33,30.5 30.2,32.8 31.2,36.2 28,34 24.8,36.2 25.8,32.8 23,30.5 26.8,30.5" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1"/>
  </svg>
);

/** Twitter / X — little bird with star eye */
export const TwitterIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* background badge */}
    <rect x="4" y="4" width="48" height="48" rx="12" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* bird body */}
    <ellipse cx="29" cy="30" rx="14" ry="11" fill="#FFFDF8" stroke="#1B3A5C" strokeWidth="2"/>
    {/* wing */}
    <path d="M15 28 Q10 22 14 16 Q20 24 29 26" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5" strokeLinejoin="round"/>
    {/* tail */}
    <path d="M40 34 Q48 30 50 36 Q44 36 42 40 Q40 36 40 34 Z" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5" strokeLinejoin="round"/>
    {/* head */}
    <circle cx="38" cy="22" r="9" fill="#FFFDF8" stroke="#1B3A5C" strokeWidth="2"/>
    {/* beak */}
    <path d="M45 22 L50 20 L50 24 Z" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5" strokeLinejoin="round"/>
    {/* star eye */}
    <polygon points="38,19 38.8,21.5 41.5,21.5 39.5,23 40.2,25.5 38,24 35.8,25.5 36.5,23 34.5,21.5 37.2,21.5" fill="#1B3A5C"/>
    {/* music note decoration */}
    <text x="14" y="44" fontSize="10" fill="#89C4E1" fontFamily="sans-serif">♪</text>
  </svg>
);

/** Pinterest — pin needle with a heart */
export const PinterestIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* background badge */}
    <rect x="4" y="4" width="48" height="48" rx="12" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* pin circle */}
    <circle cx="28" cy="22" r="14" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* pin drop shadow line */}
    <path d="M28 36 Q26 44 24 50" stroke="#1B3A5C" strokeWidth="2.5" strokeLinecap="round"/>
    {/* heart on pin */}
    <path d="M28 26 C28 26 22 22 22 18 C22 15.5 24 14 26 15.2 C27 15.8 27.6 16.5 28 17.2 C28.4 16.5 29 15.8 30 15.2 C32 14 34 15.5 34 18 C34 22 28 26 28 26 Z" fill="#FFFDF8" stroke="#1B3A5C" strokeWidth="1.5"/>
    {/* small stars around */}
    <polygon points="12,10 12.8,12.5 15.5,12.5 13.4,14 14.2,16.5 12,15 9.8,16.5 10.6,14 8.5,12.5 11.2,12.5" fill="#1B3A5C" opacity="0.4"/>
    <polygon points="44,10 44.8,12.5 47.5,12.5 45.4,14 46.2,16.5 44,15 41.8,16.5 42.6,14 40.5,12.5 43.2,12.5" fill="#1B3A5C" opacity="0.4"/>
  </svg>
);

/** Website / Globe — cute globe with star */
export const WebsiteIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* globe */}
    <circle cx="28" cy="28" r="22" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* latitude lines */}
    <ellipse cx="28" cy="28" rx="22" ry="11" fill="none" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.5"/>
    {/* longitude line */}
    <line x1="28" y1="6" x2="28" y2="50" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.5"/>
    {/* continent blobs */}
    <ellipse cx="20" cy="22" rx="6" ry="5" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.8"/>
    <ellipse cx="36" cy="30" rx="5" ry="6" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.8"/>
    <ellipse cx="22" cy="36" rx="4" ry="3" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.8"/>
    {/* star on top */}
    <polygon points="28,2 29.2,5.5 33,5.5 30.2,7.8 31.2,11.2 28,9 24.8,11.2 25.8,7.8 23,5.5 26.8,5.5" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.2"/>
  </svg>
);

/** Instagram — little camera with flower lens */
export const InstagramIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* background badge */}
    <rect x="4" y="4" width="48" height="48" rx="14" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* camera body */}
    <rect x="10" y="14" width="36" height="28" rx="6" fill="#FFFDF8" stroke="#1B3A5C" strokeWidth="2"/>
    {/* viewfinder bump */}
    <rect x="20" y="10" width="16" height="7" rx="3" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="1.5"/>
    {/* flash */}
    <circle cx="40" cy="17" r="3" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="1.5"/>
    {/* lens outer */}
    <circle cx="28" cy="30" r="9" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="2"/>
    {/* flower petals as lens */}
    {[0,72,144,216,288].map((a,i)=>(
      <ellipse key={i}
        cx={28+5*Math.cos((a-90)*Math.PI/180)}
        cy={30+5*Math.sin((a-90)*Math.PI/180)}
        rx="3.5" ry="2.5"
        fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1"
        transform={`rotate(${a} ${28+5*Math.cos((a-90)*Math.PI/180)} ${30+5*Math.sin((a-90)*Math.PI/180)})`}
      />
    ))}
    {/* lens centre */}
    <circle cx="28" cy="30" r="4" fill="#1B3A5C"/>
    <circle cx="26.5" cy="28.5" r="1.5" fill="white" opacity="0.6"/>
  </svg>
);

/** Email — envelope with cat ears */
export const EmailIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* cat ears on envelope */}
    <polygon points="10,18 6,8 16,16" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2" strokeLinejoin="round"/>
    <polygon points="46,18 50,8 40,16" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2" strokeLinejoin="round"/>
    {/* envelope body */}
    <rect x="4" y="16" width="48" height="32" rx="6" fill="#FFFDF8" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* fold lines */}
    <path d="M4 22 L28 36 L52 22" stroke="#1B3A5C" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
    {/* @ symbol */}
    <circle cx="28" cy="38" r="5" fill="none" stroke="#89C4E1" strokeWidth="2"/>
    <circle cx="28" cy="38" r="2" fill="#89C4E1"/>
    <path d="M33 35 L34 38 Q34 43 29 43" stroke="#89C4E1" strokeWidth="2" fill="none" strokeLinecap="round"/>
    {/* inner ear colour */}
    <polygon points="10,17 7.5,11 14,15.5" fill="#FDD5A8"/>
    <polygon points="46,17 48.5,11 42,15.5" fill="#FDD5A8"/>
  </svg>
);

/** ReadCV — little scrolled CV / document */
export const ReadCVIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* paper shadow */}
    <rect x="12" y="10" width="36" height="42" rx="5" fill="#C5E3F0" stroke="#1B3A5C" strokeWidth="0"/>
    {/* paper */}
    <rect x="8" y="6" width="36" height="42" rx="5" fill="#FFFDF8" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* folded corner */}
    <path d="M36 6 L44 6 L44 14 Z" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="1.5" strokeLinejoin="round"/>
    {/* heading line — star + bar */}
    <circle cx="16" cy="17" r="4" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
    <rect x="22" y="15" width="14" height="4" rx="2" fill="#1B3A5C"/>
    {/* text lines */}
    <rect x="13" y="25" width="24" height="2.5" rx="1.25" fill="#89C4E1"/>
    <rect x="13" y="30" width="20" height="2.5" rx="1.25" fill="#89C4E1"/>
    <rect x="13" y="35" width="22" height="2.5" rx="1.25" fill="#89C4E1"/>
    <rect x="13" y="40" width="16" height="2.5" rx="1.25" fill="#C5E3F0"/>
    {/* star bottom right */}
    <polygon points="38,40 39,43 42,43 39.8,44.8 40.6,47.8 38,46 35.4,47.8 36.2,44.8 34,43 37,43" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1"/>
  </svg>
);

/** DribbbleIcon — ball with cat paw print */
export const DribbbleIcon = ({ className = "", size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* ball */}
    <circle cx="28" cy="28" r="22" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="2.5"/>
    {/* curved lines */}
    <path d="M8 20 Q28 26 48 20" stroke="#1B3A5C" strokeWidth="2" fill="none"/>
    <path d="M10 36 Q28 30 46 36" stroke="#1B3A5C" strokeWidth="2" fill="none"/>
    {/* paw pad centre */}
    <ellipse cx="28" cy="30" rx="5" ry="4" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
    {/* paw toe beans */}
    <ellipse cx="22" cy="24" rx="3" ry="2.5" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
    <ellipse cx="28" cy="22" rx="3" ry="2.5" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
    <ellipse cx="34" cy="24" rx="3" ry="2.5" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1.5"/>
  </svg>
);

// ─────────────────────────────────────────────
// EXTRA DECORATIVE ICONS
// ─────────────────────────────────────────────

/** Moon — crescent with star face */
export const MoonIcon = ({ className = "", size = 36 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M38 8 Q20 12 18 30 Q16 48 34 52 Q18 54 10 40 Q2 24 14 12 Q24 2 38 8 Z" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="2.5"/>
    <circle cx="28" cy="26" r="2" fill="#1B3A5C"/>
    <circle cx="22" cy="32" r="2" fill="#1B3A5C"/>
    <path d="M22 38 Q27 42 32 38" stroke="#1B3A5C" strokeWidth="2" fill="none" strokeLinecap="round"/>
    {/* stars */}
    <polygon points="48,10 49,13 52,13 50,15 50.8,18 48,16.5 45.2,18 46,15 44,13 47,13" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="1"/>
    <polygon points="52,28 52.8,30.5 55.5,30.5 53.4,32 54.2,34.5 52,33 49.8,34.5 50.6,32 48.5,30.5 51.2,30.5" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="1"/>
  </svg>
);

/** Heart — chubby heart with shine */
export const HeartIcon = ({ className = "", size = 32 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M28 48 C28 48 6 36 6 20 C6 13 11 8 18 9 C22 9.5 25.5 12 28 15 C30.5 12 34 9.5 38 9 C45 8 50 13 50 20 C50 36 28 48 28 48 Z" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2.5"/>
    <ellipse cx="20" cy="18" rx="5" ry="4" fill="white" opacity="0.4" transform="rotate(-20 20 18)"/>
  </svg>
);

/** Sparkle / wand star */
export const SparkleIcon = ({ className = "", size = 32 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* main 4-point star */}
    <path d="M28 4 L32 24 L52 28 L32 32 L28 52 L24 32 L4 28 L24 24 Z" fill="#F4A96A" stroke="#1B3A5C" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* small sparkles */}
    <polygon points="48,8 48.8,10.5 51.5,10.5 49.4,12 50.2,14.5 48,13 45.8,14.5 46.6,12 44.5,10.5 47.2,10.5" fill="#89C4E1" stroke="#1B3A5C" strokeWidth="1"/>
    <polygon points="8,10 8.8,12.5 11.5,12.5 9.4,14 10.2,16.5 8,15 5.8,16.5 6.6,14 4.5,12.5 7.2,12.5" fill="#FDD5A8" stroke="#1B3A5C" strokeWidth="1"/>
    {/* centre shine */}
    <circle cx="28" cy="28" r="4" fill="white" opacity="0.5"/>
  </svg>
);