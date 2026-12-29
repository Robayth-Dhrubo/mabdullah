import { Pause, Play } from "lucide-react";
import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { Flag } from "@/components/site/flag";
import { useLocale, useLocalPath, useT } from "@/lib/i18n";
import { motionAllowed, setMotion, useMotion, useRunning } from "@/lib/motion";

/** Scripts whose letters join up or stack, which would break if taken apart. */
const JOINED = /[\p{Script=Arabic}\p{Script=Hebrew}\p{M}]|[\u0900-\u0dff]/u;

/**
 * One word of a headline that changes, letter by letter. Screen readers and
 * search engines get the sentence it stands in, from the element around it.
 */
export function ChangingWord({ words }: { words: readonly string[] }) {
  const { target, running } = useRunning<HTMLSpanElement>();
  const [at, setAt] = useState(0);
  const [out, setOut] = useState(false);
  // What follows the word glides to its new place instead of jumping there.
  useLayoutEffect(() => {
    const word = target.current?.firstElementChild as HTMLElement | null;
    if (at && word) target.current!.style.width = word.offsetWidth + "px";
  }, [at, target]);
  useEffect(() => {
    if (!running || words.length < 2) return;
    const leave = window.setTimeout(() => setOut(true), 2300);
    const change = window.setTimeout(() => {
      setOut(false);
      setAt((now) => (now + 1) % words.length);
    }, 2600);
    return () => {
      clearTimeout(leave);
      clearTimeout(change);
    };
  }, [running, at, words.length]);
  const word = words[at % words.length]!;
  const letters = JOINED.test(word) ? [word] : [...word];
  return (
    <span ref={target} className={`changing ${out ? "changing-out" : ""}`}>
      <span className="inline-block">
        {letters.map((letter, i) => (
          <span
            key={at + letter + i}
            className={at ? "changing-in" : undefined}
            style={{ animationDelay: `${i * 45}ms` }}
          >
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}

/** A number that counts up the first time it is reached. */
export function CountUp({ value }: { value: number }) {
  const locale = useLocale();
  const format = new Intl.NumberFormat(locale, { useGrouping: false });
  const target = useRef<HTMLSpanElement>(null);
  const text = format.format(value);
  const print = useRef(format);
  useLayoutEffect(() => {
    print.current = format;
  });
  useEffect(() => {
    const element = target.current;
    if (
      !element ||
      !motionAllowed() ||
      typeof IntersectionObserver === "undefined" ||
      // Already being read.
      element.getBoundingClientRect().top < window.innerHeight
    )
      return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const draw = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        element.textContent = print.current.format(
          Math.round(value * (1 - (1 - t) ** 4)),
        );
        if (t < 1) frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = print.current.format(value);
    };
  }, [value]);
  return <span ref={target}>{text}</span>;
}

/**
 * The target countries, passing by in the company's own order. It stops under
 * the pointer and for the keyboard, and stands still for less motion.
 */
export function CountryRibbon({
  countries,
}: {
  countries: readonly { slug: string; name: string }[];
}) {
  const tr = useT();
  const localPath = useLocalPath();
  const { target, running } = useRunning<HTMLDivElement>();
  const list = (copy: boolean) => (
    <ul aria-hidden={copy || undefined}>
      {countries.map((country) => (
        <li key={country.slug}>
          <a
            href={localPath("/countries/" + encodeURIComponent(country.slug))}
            tabIndex={copy ? -1 : undefined}
          >
            <Flag country={country.name} size={26} className="!ring-ink/10" />
            {tr(country.name)}
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      ref={target}
      data-running={running}
      role="group"
      aria-label={tr("Target countries")}
      className="ribbon"
    >
      <div>
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}

/** Photographs passing by, the way a hand moves along a wall of them. */
export function PhotoRibbon({
  photos,
}: {
  photos: readonly { src: string; alt: string }[];
}) {
  const tr = useT();
  const { target, running } = useRunning<HTMLDivElement>();
  return (
    <div
      ref={target}
      data-running={running}
      role="group"
      aria-label={tr("Photo & Video Gallery")}
      className="ribbon ribbon-photos"
    >
      <div>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined}>
            {photos.map((photo) => (
              <li key={photo.src}>
                <img
                  src={photo.src}
                  alt={copy ? "" : tr(photo.alt)}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Stops and starts everything that moves by itself, on every page. */
export function MotionButton({ className = "" }: { className?: string }) {
  const tr = useT();
  const on = useMotion();
  const [ready, setReady] = useState(false);
  // Nothing to stop for somebody whose device already asks for less motion.
  useEffect(() => {
    setReady(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  if (!ready) return null;
  const Icon = on ? Pause : Play;
  return (
    <button
      type="button"
      onClick={() => setMotion(!on)}
      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 hover:underline ${className}`}
    >
      <Icon aria-hidden className="size-3.5" />
      {tr(on ? "Pause animations" : "Play animations")}
    </button>
  );
}

export type Stop = { id: string; label: string };

/**
 * The parts of a long page, kept in reach below the bar. The part being read
 * is marked, and the line under it shows how far down the page that is.
 */
export function PageTabs({
  stops,
  action,
}: {
  stops: readonly Stop[];
  action?: ReactNode;
}) {
  const tr = useT();
  const [at, setAt] = useState("");
  const list = useRef<HTMLUListElement>(null);
  const ids = stops.map(({ id }) => id).join(" ");
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setAt(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids.split(" ")) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);
  useEffect(() => {
    const row = list.current;
    const tab = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!row || !tab) return;
    // Sideways only, so that the page itself never moves.
    row.scrollLeft +=
      tab.getBoundingClientRect().left +
      tab.offsetWidth / 2 -
      (row.getBoundingClientRect().left + row.clientWidth / 2);
  }, [at]);
  return (
    <nav aria-label={tr("On this page")} className="page-tabs">
      <div className="container-x flex items-center gap-4">
        <ul ref={list}>
          {stops.map(({ id, label }) => (
            <li key={id}>
              <a href={"#" + id} aria-current={at === id || undefined}>
                {tr(label)}
              </a>
            </li>
          ))}
        </ul>
        {action}
      </div>
    </nav>
  );
}
