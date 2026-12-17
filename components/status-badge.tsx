// A status in words with a dot of its colour before them, never colour alone.
export function StatusBadge({ children }: { readonly children: string }) {
  return (
    <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-info-subtle px-2.5 py-0.5 text-xs font-bold whitespace-normal break-words text-info">
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-info" />
      {children}
    </span>
  );
}
