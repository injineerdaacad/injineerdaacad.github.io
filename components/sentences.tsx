// A description with each sentence on its own line, as the owner's other sites show text.
import type { ReactNode } from "react";
import { DEFAULT_LOCALE } from "@/content/constants";

// Somali has no sentence-break rules of its own, so the English segmenter splits both pages.
const sentenceSegmenter = new Intl.Segmenter(DEFAULT_LOCALE, { granularity: "sentence" });

function listSentences(text: string): string[] {
  return Array.from(sentenceSegmenter.segment(text), ({ segment }) => segment.trim()).filter(
    Boolean,
  );
}

// A sentence a line reads at a glance where one block didn't (the owner's design rule).
export function Sentences({ children }: { readonly children: ReactNode }) {
  if (typeof children !== "string") return children;

  const sentences = listSentences(children);
  if (sentences.length < 2) return children;

  return sentences.map((sentence, index) => (
    <span
      // biome-ignore lint/suspicious/noArrayIndexKey: two sentences may read the same, and never move.
      key={index}
      className="block leading-relaxed not-first:mt-1"
    >
      {sentence}
    </span>
  ));
}
