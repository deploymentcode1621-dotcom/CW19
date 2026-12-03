export const locales = ["en", "mr"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Turns every { en, mr } leaf in a content object into the string for one language. */
export type Localized<T> = T extends { en: string; mr: string }
  ? string
  : T extends readonly (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

export function localize<T>(node: T, lang: Locale): Localized<T> {
  if (Array.isArray(node)) return node.map((n) => localize(n, lang)) as Localized<T>;
  if (node && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if (typeof o.en === "string" && typeof o.mr === "string") return o[lang] as Localized<T>;
    return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, localize(v, lang)])) as Localized<T>;
  }
  return node as Localized<T>;
}
