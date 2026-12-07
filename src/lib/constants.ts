export const MARKETS = ["CA", "US"] as const;
export const JOB_ROLES = ["VET_TECH", "RECEPTIONIST", "ASSISTANT"] as const;
export const CATEGORIES = ["CLINICAL", "COMMUNICATION", "SAFETY", "SOFTWARE"] as const;

export type Market = (typeof MARKETS)[number];
export type JobRole = (typeof JOB_ROLES)[number];
export type Category = (typeof CATEGORIES)[number];
export type Locale = "en" | "fr";

export type ModuleSection = {
  heading: string;
  body: string;
};

export type ModuleFormValues = {
  id?: string;
  title: string;
  description: string;
  category: Category;
  durationMinutes: number;
  videoUrl: string;
  pdfUrl: string;
  isSample: boolean;
  markets: Market[];
  roles: JobRole[];
  sections: ModuleSection[];
};

export function isMarket(value: string): value is Market {
  return (MARKETS as readonly string[]).includes(value);
}

export function isJobRole(value: string): value is JobRole {
  return (JOB_ROLES as readonly string[]).includes(value);
}

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value);
}

export function normalizeLocale(value: string | null | undefined): Locale {
  return value === "fr" ? "fr" : "en";
}
