"use client";

import { useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "dmb-language";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): "en" | "bn" {
  return window.localStorage.getItem(STORAGE_KEY) === "bn" ? "bn" : "en";
}

function getServerSnapshot(): "en" | "bn" {
  return "en";
}

export function LanguageToggle() {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function toggle() {
    const next = lang === "en" ? "bn" : "en";
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next;
    listeners.forEach((listener) => listener());
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-200 dark:hover:text-emerald-400"
      aria-label={lang === "en" ? "Switch to Bangla" : "Switch to English"}
    >
      {lang === "en" ? "বাংলা" : "English"}
    </button>
  );
}
