"use client";

import { useEffect, useSyncExternalStore } from "react";

const THEME_CHANGE_EVENT = "theme-change";

function subscribeToTheme(onChange) {
  window.addEventListener("storage", onChange);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
}

function getThemeSnapshot() {
  return localStorage.getItem("theme") || "light";
}

function getServerThemeSnapshot() {
  return null;
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    if (theme !== null) {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  }, [theme]);

  if (theme === null) return null;

  const toggleTheme = () => {
    localStorage.setItem("theme", theme === "dark" ? "light" : "dark");
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  return (
    <button
      className="fixed top-4 right-4 bg-gray-200 dark:bg-gray-800 px-4 py-2 rounded"
      onClick={toggleTheme}
    >
      {theme === "dark" ? "Modo Claro" : "Modo Oscuro"}
    </button>
  );
}
