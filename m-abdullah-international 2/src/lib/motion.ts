import { useEffect, useRef, useState } from "react";

/**
 * One switch for everything on the website that moves by itself. A visitor who
 * asked their device for less motion never starts it, and anybody else can stop
 * it with the button on the page. The choice is remembered.
 */
const KEY = "motion";
const CHANGED = "motionchange";

const paused = () => {
  try {
    return localStorage.getItem(KEY) === "off";
  } catch {
    return false;
  }
};

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const motionAllowed = () => !reduced() && !paused();

export function setMotion(on: boolean) {
  try {
    if (on) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, "off");
  } catch {
    // Private windows may refuse storage. The page itself still stops.
  }
  document.documentElement.dataset["motion"] = on ? "on" : "off";
  window.dispatchEvent(new Event(CHANGED));
}

/** False on the server and until the page has started. */
export function useMotion() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () =>
      setOn(
        !preference.matches &&
          !paused() &&
          document.documentElement.dataset["motion"] !== "off",
      );
    read();
    preference.addEventListener("change", read);
    window.addEventListener(CHANGED, read);
    return () => {
      preference.removeEventListener("change", read);
      window.removeEventListener(CHANGED, read);
    };
  }, []);
  return on;
}

/** Whether something is on screen while motion is allowed. */
export function useRunning<T extends Element>() {
  const target = useRef<T>(null);
  const motion = useMotion();
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!target.current) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) =>
      setSeen(!!entry?.isIntersecting),
    );
    observer.observe(target.current);
    return () => observer.disconnect();
  }, []);
  return { target, running: motion && seen };
}

const BLOCKS = "[data-reveal-children] > *, [data-reveal]";

/**
 * Sections rise into place as they are reached. Whatever is on screen when the
 * page opens is left alone, and nothing is hidden unless this code is running,
 * so the page is complete without it.
 */
export function useScrollReveal(active: boolean) {
  useEffect(() => {
    if (!active || typeof IntersectionObserver === "undefined") return;
    const root = document.documentElement;
    if (!motionAllowed()) {
      root.dataset["motion"] = "off";
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries)
          if (isIntersecting) {
            (target as HTMLElement).dataset["shown"] = "";
            observer.unobserve(target);
          }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const add = (scope: ParentNode) => {
      for (const block of scope.querySelectorAll<HTMLElement>(BLOCKS)) {
        if ("shown" in block.dataset) continue;
        block.dataset["reveal"] ||= block.matches("ul, ol, dl")
          ? "list"
          : "block";
        // Read once here, so that opening the page never makes it blink.
        if (block.getBoundingClientRect().top < window.innerHeight)
          block.dataset["shown"] = "";
        else observer.observe(block);
      }
    };
    add(document);
    root.dataset["motion"] = "on";
    // A page that follows without a full load brings blocks of its own.
    const changes = new MutationObserver((records) => {
      if (
        records.some(({ addedNodes }) =>
          [...addedNodes].some((node) => node instanceof Element),
        )
      )
        add(document);
    });
    changes.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      changes.disconnect();
    };
  }, [active]);
}
