import { en, type Messages } from "./en";
import { fr } from "./fr";
import { normalizeLocale, type Locale } from "@/lib/constants";

const dictionaries: Record<Locale, Messages> = { en, fr };

export type { Messages, Locale };

/**
 * UI strings live in src/i18n. `en` is the source shape; `fr` must match it.
 * To add a language, create a dictionary of type Messages and register it here.
 * Sample module bodies are stored in the database (English). A later translation
 * can add localized columns without changing this dictionary.
 */
export function getMessages(locale: string | null | undefined): Messages {
  return dictionaries[normalizeLocale(locale)];
}

export function formatMessage(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ""));
}
