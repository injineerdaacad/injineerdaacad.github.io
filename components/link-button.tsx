// A link drawn as a button: always its icon and its words, filled or tinted in a tone.
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { buildClasses, PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS } from "./class-names";
import type { ChartTone } from "./tones";

export function LinkButton({
  href,
  icon: Icon,
  tone,
  children,
}: {
  readonly href: string;
  readonly icon: LucideIcon;
  readonly tone?: ChartTone;
  readonly children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={
        tone === undefined
          ? PRIMARY_BUTTON_CLASS
          : buildClasses(SECONDARY_BUTTON_CLASS, tone.toneClass)
      }
    >
      <Icon aria-hidden="true" />
      <span className="min-w-0 break-words">{children}</span>
    </a>
  );
}
