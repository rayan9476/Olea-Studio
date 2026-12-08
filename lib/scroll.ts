type LenisLike = {
  scrollTo?: (
    target: number | string | HTMLElement,
    opts?: { offset?: number; duration?: number; immediate?: boolean },
  ) => void;
  start?: () => void;
};

export function isPlainLeftClick(
  e: Pick<MouseEvent, "button" | "metaKey" | "ctrlKey" | "shiftKey" | "altKey">,
): boolean {
  return (
    e.button === 0 &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.shiftKey &&
    !e.altKey
  );
}

export function cleanUrlHash(): void {
  if (typeof window === "undefined") return;
  window.history.replaceState(
    null,
    "",
    window.location.pathname + window.location.search,
  );
}

export function scrollToSection(hash: string): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!id) return false;

  const el = document.getElementById(id);
  if (!el) return false;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const rootFontSize =
    parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const navOffset = -rootFontSize * 4.5;

  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis?.scrollTo) {
    if (prefersReducedMotion) {
      lenis.scrollTo(el, { offset: navOffset, immediate: true });
    } else {
      lenis.scrollTo(el, { offset: navOffset, duration: 1.1 });
    }
  } else {
    el.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  cleanUrlHash();

  const focusTarget =
    el.querySelector<HTMLElement>("h1, h2, h3, h4, h5, h6") ?? el;
  if (!focusTarget.hasAttribute("tabindex")) {
    focusTarget.setAttribute("tabindex", "-1");
  }
  focusTarget.focus({ preventScroll: true });

  return true;
}
