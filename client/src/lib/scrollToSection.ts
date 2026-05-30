const PENDING_SECTION_KEY = "starlume:scrollToSection";

if (typeof window !== "undefined" && "scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

export type NavigateFn = (to: string) => void;

export function setPendingSection(sectionId: string) {
  sessionStorage.setItem(PENDING_SECTION_KEY, sectionId.replace(/^#/, ""));
}

export function getPendingSection(): string | null {
  return sessionStorage.getItem(PENDING_SECTION_KEY);
}

export function clearPendingSection() {
  sessionStorage.removeItem(PENDING_SECTION_KEY);
}

export function scrollToSectionElement(
  sectionId: string,
  behavior: ScrollBehavior = "auto"
): boolean {
  const element = document.getElementById(sectionId);
  if (!element) return false;

  element.scrollIntoView({ behavior, block: "start" });
  return true;
}

export function scheduleSectionScroll(sectionId: string) {
  const id = sectionId.replace(/^#/, "");
  if (!id) return;

  const attemptScroll = () => {
    if (scrollToSectionElement(id, "auto")) {
      clearPendingSection();
      return true;
    }
    return false;
  };

  attemptScroll();
  [0, 50, 100, 200, 400, 700, 1000, 1500, 2000].forEach((ms) => {
    window.setTimeout(attemptScroll, ms);
  });
}

export function navigateToHomeSection(
  sectionId: string,
  _setLocation: NavigateFn,
  currentLocation: string
) {
  const id = sectionId.replace(/^#/, "");

  if (currentLocation === "/") {
    scrollToSectionElement(id, "smooth");
    return;
  }

  window.location.assign(`/#${id}`);
}

export function parseSectionFromHref(href: string): string | null {
  const match = href.match(/#(.+)$/);
  return match ? match[1] : null;
}

export function scrollToHashOnLoad() {
  const hash = window.location.hash.replace("#", "");
  if (hash) {
    scheduleSectionScroll(hash);
  }
}

export function runHomeSectionScroll() {
  const pending = getPendingSection();
  if (pending) {
    scheduleSectionScroll(pending);
    return;
  }
  scrollToHashOnLoad();
}
