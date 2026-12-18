// The files the colour check lets hold white or black, each with its reason (README, UI rules).
export type ColourException = { readonly path: string; readonly reason: string };

// A path that ends in / covers its folder; an entry with nothing left to excuse fails the check.
export const COLOUR_EXCEPTIONS: readonly ColourException[] = [];
