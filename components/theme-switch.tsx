"use client";

// The light, dark and system switch, saved in the theme cookie and applied at once.
import { Monitor, Moon, Sun } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { ThemeMode } from "@/content/constants";
import { messages } from "@/content/messages";
import { buildClasses, SEGMENT_CLASS, SEGMENTED_CLASS } from "./class-names";
import { syncThemeMode, THEME_COOKIE, THEME_COOKIE_MAX_AGE_SECONDS } from "./theme";
import { findChartTone } from "./tones";

const THEME_ICONS = { [ThemeMode.light]: Sun, [ThemeMode.dark]: Moon, [ThemeMode.system]: Monitor };

// Starts at the fourth colour, so it doesn't repeat the menu's first chips just under it.
const THEME_TONE_START = 3;

function useThemeMode() {
  const [mode, setMode] = useState<ThemeMode | null>(null);

  // The head script has already set the page's theme; this only reads which mode chose it.
  useLayoutEffect(() => {
    setMode(syncThemeMode());
  }, []);

  function updateThemeMode(nextMode: ThemeMode) {
    // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API needs Safari 18.4, newer than the browsers Next.js supports
    document.cookie = `${THEME_COOKIE}=${nextMode}; path=/; max-age=${THEME_COOKIE_MAX_AGE_SECONDS}; samesite=lax`;
    setMode(syncThemeMode());
  }

  return { mode, updateThemeMode };
}

export function ThemeSwitch({ className }: { readonly className?: string }) {
  const { mode, updateThemeMode } = useThemeMode();

  return (
    <fieldset className={buildClasses(SEGMENTED_CLASS, className)}>
      <legend className="sr-only">{messages.theme.label}</legend>

      {Object.values(ThemeMode).map((option, index) => {
        const Icon = THEME_ICONS[option];

        return (
          <button
            key={option}
            type="button"
            aria-pressed={mode === option}
            onClick={() => updateThemeMode(option)}
            className={buildClasses(
              SEGMENT_CLASS,
              findChartTone(index + THEME_TONE_START).toneClass,
            )}
          >
            <Icon aria-hidden="true" />
            {messages.theme[option]}
          </button>
        );
      })}
    </fieldset>
  );
}
