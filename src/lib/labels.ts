import type { Messages } from "@/i18n/en";

export function categoryLabel(messages: Messages, category: string) {
  switch (category) {
    case "CLINICAL":
      return messages.categories.clinical;
    case "COMMUNICATION":
      return messages.categories.communication;
    case "SAFETY":
      return messages.categories.safety;
    case "SOFTWARE":
      return messages.categories.software;
    default:
      return category;
  }
}

export function roleLabel(messages: Messages, role: string) {
  switch (role) {
    case "VET_TECH":
      return messages.vetTech;
    case "RECEPTIONIST":
      return messages.receptionist;
    case "ASSISTANT":
      return messages.assistant;
    default:
      return role;
  }
}

export function marketLabel(messages: Messages, market: string) {
  switch (market) {
    case "CA":
      return messages.canada;
    case "US":
      return messages.unitedStates;
    default:
      return market;
  }
}

export function formatDate(locale: string, market: string | null, date: Date) {
  const tag = locale === "fr" ? "fr-CA" : market === "US" ? "en-US" : "en-CA";
  return new Intl.DateTimeFormat(tag, { dateStyle: "medium" }).format(date);
}

export function errorText(messages: Messages, code?: string) {
  if (!code) return null;
  const bag = messages.errors as Record<string, string>;
  return bag[code] ?? messages.errors.generic;
}
