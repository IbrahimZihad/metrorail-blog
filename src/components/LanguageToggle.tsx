"use client";

import { useEffect, useState } from "react";

export function LanguageToggle() {
  const [lang, setLang] = useState<"en" | "bn">(() => {
    if (typeof window === "undefined") return "en";
    return window.localStorage.getItem("mrb-language") === "bn" ? "bn" : "en";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function toggle() {
    const next = lang === "en" ? "bn" : "en";
    setLang(next);
    document.documentElement.lang = next;
    window.localStorage.setItem("mrb-language", next);
  }

  return (
    <button type="button" onClick={toggle} className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-200" aria-label={lang === "en" ? "Switch to Bangla" : "English-এ যান"}>
      {lang === "en" ? "বাংলা" : "English"}
    </button>
  );
}
