const INTERNAL_PREFIXES = [
  "/about",
  "/articles",
  "/events/",
  "/products/",
  "/gallery/",
  "/lifestyle/",
  "/signature/",
];

export function isInternalPage(location: string): boolean {
  return INTERNAL_PREFIXES.some(
    (prefix) => location === prefix || location.startsWith(prefix)
  );
}
