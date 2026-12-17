// The framed card of one subject, the coloured tile or logo beside a title, and the bordered table.
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import type { LogoInput } from "@/content/schema";
import { buildClasses } from "./class-names";
import { Sentences } from "./sentences";
import type { ChartTone } from "./tones";

const CARD_CLASS =
  "flex min-w-0 flex-col gap-4 rounded-lg border border-border bg-surface p-4 sm:p-5";

// Literal class names, so Tailwind finds each one.
const SWING_ON = {
  card: "group-hover/card:animate-icon-swing",
  row: "group-hover/row:animate-icon-swing",
  heading: "group-hover/heading:animate-icon-swing",
  link: "group-hover/link:animate-icon-swing",
} as const;

const TILE_SIZES = {
  small: "size-8 rounded-lg [&_svg]:size-4",
  large: "size-10 rounded-lg [&_svg]:size-5",
} as const;

export function ToneTile({
  icon: Icon,
  tone,
  size = "small",
  swingOn,
}: {
  readonly icon: LucideIcon;
  readonly tone: ChartTone;
  readonly size?: keyof typeof TILE_SIZES;
  readonly swingOn?: keyof typeof SWING_ON;
}) {
  return (
    <span
      className={buildClasses(
        "flex shrink-0 items-center justify-center",
        TILE_SIZES[size],
        tone.tile,
      )}
    >
      <Icon aria-hidden="true" className={swingOn === undefined ? undefined : SWING_ON[swingOn]} />
    </span>
  );
}

// Multiply turns a logo's white paper into the tile's colour, so it sits on the tile cleanly.
export function LogoTile({ logo }: { readonly logo: LogoInput }) {
  return (
    <span className="isolate flex h-14 w-28 shrink-0 items-center justify-center rounded-lg border border-border bg-logo-tile p-1.5">
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        className="h-full w-full object-contain mix-blend-multiply"
      />
    </span>
  );
}

export function SectionCard({
  id,
  title,
  icon,
  logo,
  tone,
  description,
  meta,
  className,
  children,
}: {
  readonly id: string;
  readonly title: string;
  readonly icon: LucideIcon;
  readonly logo?: LogoInput;
  readonly tone: ChartTone;
  readonly description?: string;
  readonly meta?: ReactNode;
  readonly className?: string;
  readonly children?: ReactNode;
}) {
  return (
    <article
      aria-labelledby={id}
      className={buildClasses(
        "group/card",
        CARD_CLASS,
        tone.panel,
        "border-s-4 border-s-(--tone)",
        className,
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        {logo === undefined ? (
          <ToneTile icon={icon} tone={tone} swingOn="card" />
        ) : (
          <LogoTile logo={logo} />
        )}

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h3 id={id} className="font-display text-lg leading-snug font-bold break-words">
            {title}
          </h3>

          {meta}

          {description === undefined ? null : (
            <p className="text-sm break-words text-text-muted">
              <Sentences>{description}</Sentences>
            </p>
          )}
        </div>
      </div>

      {children}
    </article>
  );
}

type CardColumn = {
  readonly key: string;
  readonly label: string;
  readonly className?: string;
};

export function CardTable({
  columns,
  label,
  children,
}: {
  readonly columns: readonly CardColumn[];
  readonly label: string;
  readonly children: ReactNode;
}) {
  // On a phone each row stacks, name over text, so long Somali words never push the table wider than the screen.
  return (
    <div className="overflow-x-auto rounded-lg border border-border-strong bg-surface">
      <table
        aria-label={label}
        className="w-full text-sm [&_td]:px-3 [&_td]:py-2.5 [&_td]:align-top [&_th]:px-3 [&_th]:py-2 max-sm:[&_td]:block max-sm:[&_td+td]:pt-0 max-sm:[&_thead]:sr-only max-sm:[&_tr]:block"
      >
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={buildClasses("font-bold", column.className)}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-border">{children}</tbody>
      </table>
    </div>
  );
}
