// A summary's facts, label over value, as many to a line as fit.
import type { ReactNode } from "react";
import { buildClasses } from "./class-names";

type Fact = {
  readonly key: string;
  readonly label: string;
  readonly value: ReactNode;
};

export function FactList({
  facts,
  label,
  isFramed = false,
}: {
  readonly facts: readonly Fact[];
  readonly label?: string;
  readonly isFramed?: boolean;
}) {
  return (
    <dl
      aria-label={label}
      className={buildClasses(
        "flex flex-wrap gap-x-6 gap-y-3",
        isFramed && "rounded-lg border border-border bg-surface p-4",
      )}
    >
      {facts.map((fact) => (
        <div key={fact.key} className="min-w-0 break-words lg:whitespace-nowrap">
          <dt className="text-sm text-text-muted">{fact.label}</dt>
          <dd className="font-semibold">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
