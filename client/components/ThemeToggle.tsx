import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;
  const current = theme === "system" ? systemTheme : theme;

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      className="inline-flex h-9 items-center gap-2 rounded-md border bg-white/70 px-3 text-sm text-foreground/80 shadow-sm backdrop-blur hover:bg-white dark:bg-zinc-900/50 dark:border-zinc-800 dark:hover:bg-zinc-900"
      onClick={() => setTheme(current === "dark" ? "light" : "dark")}
   >
      {current === "dark" ? (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M21.64 13A9 9 0 1111 2.36a7 7 0 0010.64 10.64z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zm10.48 0l1.79-1.8 1.42 1.41-1.8 1.79-1.41-1.4zM12 4V1h-0v3h0zm0 19v-3h0v3h0zM4 12H1v0h3v0zm19 0h-3v0h3v0zM6.76 19.16l-1.42 1.42-1.79-1.8 1.41-1.41 1.8 1.79zm10.48 0l1.41 1.41 1.8-1.79-1.42-1.42-1.79 1.8zM12 18a6 6 0 100-12 6 6 0 000 12z" />
        </svg>
      )}
      <span className="hidden sm:inline">{current === "dark" ? "Dark" : "Light"}</span>
    </button>
  );
}
