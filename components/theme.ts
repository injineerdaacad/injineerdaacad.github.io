// Light, dark and system mode: the cookie that keeps the choice and the head script applying it.
import { ThemeMode } from "@/content/constants";

export const THEME_COOKIE = "theme";
export const THEME_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

const PREFERS_DARK_QUERY = "(prefers-color-scheme: dark)";

// Also serialised into THEME_SCRIPT, so it may use only its arguments and browser globals.
function syncDocumentTheme(cookieName: string, modes: typeof ThemeMode, query: string): ThemeMode {
  const stored = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${cookieName}=`))
    ?.slice(cookieName.length + 1);

  const isMode = (value: string | undefined): value is ThemeMode =>
    value === modes.light || value === modes.dark || value === modes.system;

  const mode = isMode(stored) ? stored : modes.system;
  const isDark = mode === modes.dark || (mode === modes.system && matchMedia(query).matches);

  document.documentElement.dataset.theme = isDark ? modes.dark : modes.light;
  return mode;
}

const SYNC_ARGUMENTS = [THEME_COOKIE, ThemeMode, PREFERS_DARK_QUERY]
  .map((value) => JSON.stringify(value))
  .join(",");

export const THEME_SCRIPT = `{const sync=()=>(${syncDocumentTheme.toString()})(${SYNC_ARGUMENTS});sync();matchMedia(${JSON.stringify(PREFERS_DARK_QUERY)}).addEventListener("change",sync)}`;

export function syncThemeMode(): ThemeMode {
  return syncDocumentTheme(THEME_COOKIE, ThemeMode, PREFERS_DARK_QUERY);
}
