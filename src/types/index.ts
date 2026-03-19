// src/types/index.ts

export interface GardenMilestone {
  id: string;
  date: string;
  title: string;
  description: string;
  category: "personal" | "professional" | "technical" | "creative";
  plant: "sprout" | "flower" | "tree" | "mushroom" | "succulent";
  emoji: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  status: "successful" | "learning" | "ongoing";
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  year: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  createdAt?: Date;
}

export interface NavItem {
  label: string;
  href: string;
  emoji: string;
}
