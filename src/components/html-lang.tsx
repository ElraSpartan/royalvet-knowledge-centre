"use client";

import { useEffect } from "react";

export function HtmlLang() {
  useEffect(() => {
    const match = document.cookie.match(/(?:^|; )rv_locale=([^;]*)/);
    const value = match ? decodeURIComponent(match[1] ?? "") : "en";
    document.documentElement.lang = value === "fr" ? "fr" : "en";
  }, []);
  return null;
}
