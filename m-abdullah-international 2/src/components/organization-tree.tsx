import {
  ArrowUpToLine,
  Maximize,
  Minus,
  MoveHorizontal,
  Plus,
  Search,
  UnfoldVertical,
} from "lucide-react";
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import logo from "@/assets/mabdullah-logo.png";
import { TeamPortrait } from "@/components/team-portrait";
import { useLocale, useT } from "@/lib/i18n";
import { direction } from "@/lib/language";
import { teamTree, type Branch, type PublicProfile } from "@/lib/team";

export function MemberLabel({
  person,
  fallback = "Office team",
  intro,
}: {
  person: PublicProfile;
  fallback?: string;
  /** One line about the head of the company. */
  intro?: string;
}) {
  const tr = useT();
  return (
    <>
      <TeamPortrait
        name={person.name}
        photo={person.photo}
        className="org-photo"
      />
      <span className="org-identity">
        <bdi translate="no" className="org-name">
          {person.name}
        </bdi>
        <span className="org-role">{tr(person.role || fallback)}</span>
        {person.department && (
          <span className="org-department">{tr(person.department)}</span>
        )}
        {intro && <span className="org-intro">{tr(intro)}</span>}
      </span>
    </>
  );
}

function EmployeeSearch({
  people,
  onChoose,
}: {
  people: PublicProfile[];
  onChoose: (person: PublicProfile) => void;
}) {
  const tr = useT();
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const found = term
    ? people.filter((p) =>
        [
          p.name,
          p.role,
          p.department,
          tr(p.role || "Office team"),
          p.department && tr(p.department),
        ]
          .join(" ")
          .toLowerCase()
          .includes(term),
      )
    : [];
  function choose(person: PublicProfile) {
    setQuery("");
    onChoose(person);
  }
  return (
    <div
      className="org-search"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setQuery("");
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setQuery("");
          e.currentTarget.querySelector("input")?.focus();
        }
      }}
    >
      <Search aria-hidden size={18} />
      <input
        type="search"
        aria-label={tr("Search team members")}
        placeholder={tr("Search team members")}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing && found[0]) {
            e.preventDefault();
            choose(found[0]);
          }
        }}
      />
      {term && (
        <div className="org-results">
          {!found.length && <p role="status">{tr("No matching profiles")}</p>}
          {found.map((person) => (
            <button
              key={person.id}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(person)}
            >
              <bdi translate="no">{person.name}</bdi>
              <span>{tr(person.role || "Office team")}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Keep the tree itself at its natural size. Only the frame occupies scaled
// space in the scrollport, so zooming out doesn't leave empty scrollbars.
type View = {
  zoom: number | "auto" | "fit";
  anchor?: string;
  focus?: boolean;
  center?: { x: number; y: number };
};

function useTreeView() {
  const viewport = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLUListElement>(null);
  const [view, setView] = useState<View>({ zoom: "auto" });
  const [scale, setScale] = useState(1);
  const [wide, setWide] = useState(false);

  useLayoutEffect(() => {
    const area = viewport.current!;
    const tree = stage.current!;
    const frame = tree.parentElement!;
    let focus = view.focus;
    const position = () => {
      const width = tree.offsetWidth;
      const height = tree.offsetHeight;
      const fit = Math.min(
        1,
        width ? area.clientWidth / width : 1,
        height
          ? (parseFloat(getComputedStyle(area).maxHeight) || height) / height
          : 1,
      );
      const factor =
        view.zoom === "fit"
          ? fit
          : view.zoom === "auto"
            ? Math.max(0.82, fit)
            : view.zoom;
      tree.style.transform = "scale(" + factor + ")";
      frame.style.width = Math.ceil(width * factor) + "px";
      frame.style.height = Math.ceil(height * factor) + "px";
      setScale(factor);
      setWide(frame.offsetWidth > area.clientWidth);
      const card = view.anchor ? document.getElementById(view.anchor) : null;
      if (card) {
        const rect = card.getBoundingClientRect();
        const bounds = area.getBoundingClientRect();
        area.scrollLeft +=
          rect.left + rect.width / 2 - bounds.left - area.clientWidth / 2;
        area.scrollTop +=
          rect.top + rect.height / 2 - bounds.top - area.clientHeight / 2;
        if (focus) {
          focus = false;
          card
            .querySelector<HTMLElement>(".org-person")
            ?.focus({ preventScroll: true });
          // Narrow screens scroll the page itself, not the tree.
          card.scrollIntoView?.({ block: "nearest", inline: "nearest" });
        }
      } else {
        area.scrollLeft =
          area.scrollWidth * (view.center?.x ?? 0.5) - area.clientWidth / 2;
        area.scrollTop = view.center
          ? area.scrollHeight * view.center.y - area.clientHeight / 2
          : 0;
      }
    };
    position();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(position);
    observer.observe(area);
    observer.observe(tree);
    return () => observer.disconnect();
  }, [view]);

  function zoomBy(step: number) {
    const area = viewport.current!;
    setView({
      zoom: Math.max(0.2, Math.min(2, scale + step)),
      center: {
        x: (area.scrollLeft + area.clientWidth / 2) / (area.scrollWidth || 1),
        y: (area.scrollTop + area.clientHeight / 2) / (area.scrollHeight || 1),
      },
    });
  }
  return { viewport, stage, scale, wide, view, setView, zoomBy };
}

type TreeProps<T extends PublicProfile> = {
  people: T[];
  /** Offers the view controls only once the tree outgrows its place. */
  quiet?: boolean;
  renderCard: (node: Branch<T>, manager: T | null) => ReactNode;
};

/** A null branch represents the company when there are several independent roots. */
export function OrganizationTree<T extends PublicProfile>({
  people,
  quiet = false,
  renderCard,
}: TreeProps<T>) {
  const tr = useT();
  const locale = useLocale();
  const count = new Intl.NumberFormat(locale);
  const prefix = useId();
  const [collapsed, setCollapsed] = useState<Set<string | null>>(new Set());
  const roots = teamTree(people);
  const { viewport, stage, view, setView, zoomBy, scale, wide } = useTreeView();
  const controls = !quiet || wide || view.zoom !== "auto";
  const across = (roots.length === 1 ? roots[0]!.reports : roots).length;
  const drag = useRef<{
    x: number;
    y: number;
    left: number;
    top: number;
  } | null>(null);
  const cardId = (id: string | null) =>
    id === null ? prefix : prefix + "-" + id;
  function choose(person: PublicProfile) {
    const closed = new Set(collapsed);
    closed.delete(null);
    const byId = new Map(people.map((p) => [p.id, p]));
    let manager = person.reportsTo;
    while (manager) {
      closed.delete(manager);
      manager = byId.get(manager)?.reportsTo ?? null;
    }
    setCollapsed(closed);
    setView({
      zoom: Math.max(1, scale),
      anchor: cardId(person.id),
      focus: true,
    });
  }

  function branch(node: Branch<T> | null, manager: T | null): ReactNode {
    const person = node?.person ?? null;
    const id = person?.id ?? null;
    const reports = node?.reports ?? roots;
    const open = !collapsed.has(id);
    const label = person
      ? tr("Direct reports") + " · " + person.name
      : tr("Team members");
    const children = cardId(id) + ":children";
    return (
      <li key={id} className="org-node">
        <div
          id={cardId(id)}
          className={
            !node
              ? "org-company"
              : node === roots[0] && roots.length === 1
                ? "org-card org-lead"
                : "org-card"
          }
        >
          {node ? (
            renderCard(node, manager)
          ) : (
            <>
              <img loading="eager" width={48} height={48} alt="" src={logo} />
              <span className="org-identity">
                <span className="org-name" dir="ltr" translate="no">
                  M Abdullah International
                </span>
                <span className="org-role">
                  {tr("Team members")} · {count.format(people.length)}
                </span>
              </span>
            </>
          )}
          {reports.length > 0 && (
            <button
              type="button"
              className="org-toggle"
              aria-expanded={open}
              aria-controls={children}
              aria-label={label + " · " + count.format(reports.length)}
              title={label + " · " + count.format(reports.length)}
              onClick={() => {
                const next = new Set(collapsed);
                if (open) next.add(id);
                else next.delete(id);
                setCollapsed(next);
                setView({ zoom: view.zoom, anchor: cardId(id) });
              }}
            >
              {open ? (
                <Minus aria-hidden size={18} strokeWidth={2.5} />
              ) : (
                count.format(reports.length)
              )}
            </button>
          )}
        </div>
        {reports.length > 0 && (
          <ul className="org-level" id={children} hidden={!open}>
            {reports.map((child) => branch(child, person))}
          </ul>
        )}
      </li>
    );
  }

  return (
    <section
      className="org-chart"
      style={{ "--across": Math.max(across, 1) } as CSSProperties}
      aria-label={tr("Organization tree")}
    >
      <div className="org-toolbar">
        <EmployeeSearch people={people} onChoose={choose} />
        {(controls || collapsed.size > 0) && (
          <div className="org-nav">
            {collapsed.size > 0 && (
              <button
                type="button"
                onClick={() => {
                  setCollapsed(new Set());
                  setView({ zoom: "auto" });
                }}
              >
                <UnfoldVertical aria-hidden size={16} />
                {tr("Expand all")}
              </button>
            )}
            {controls && (
              <button
                type="button"
                className="org-top"
                onClick={() => setView({ zoom: "auto" })}
              >
                <ArrowUpToLine aria-hidden size={17} />
                {tr("Top of tree")}
              </button>
            )}
          </div>
        )}
        {controls && (
          <div className="org-zoom">
            <button
              type="button"
              title={tr("Zoom in")}
              aria-label={tr("Zoom in")}
              disabled={scale >= 2}
              onClick={() => zoomBy(0.2)}
            >
              <Plus aria-hidden size={18} />
            </button>
            <button
              type="button"
              title={tr("Zoom out")}
              aria-label={tr("Zoom out")}
              disabled={scale <= 0.2}
              onClick={() => zoomBy(-0.2)}
            >
              <Minus aria-hidden size={18} />
            </button>
            <button
              type="button"
              title={tr("Fit to screen")}
              aria-label={tr("Fit to screen")}
              onClick={() => setView({ zoom: "fit" })}
            >
              <Maximize aria-hidden size={17} />
            </button>
          </div>
        )}
      </div>
      <div
        className="org-viewport"
        dir="ltr"
        ref={viewport}
        tabIndex={0}
        onPointerDown={(e) => {
          if (
            e.pointerType !== "mouse" ||
            e.button !== 0 ||
            (e.target as Element).closest("button")
          )
            return;
          const area = e.currentTarget;
          drag.current = {
            x: e.clientX,
            y: e.clientY,
            left: area.scrollLeft,
            top: area.scrollTop,
          };
          area.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId))
            return;
          e.currentTarget.scrollLeft =
            drag.current.left + drag.current.x - e.clientX;
          e.currentTarget.scrollTop =
            drag.current.top + drag.current.y - e.clientY;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        <div className="org-frame">
          <ul className="org-stage" ref={stage} dir={direction(locale)}>
            {branch(roots.length === 1 ? roots[0]! : null, null)}
          </ul>
        </div>
      </div>
      {wide && (
        <div className="org-hint">
          <MoveHorizontal aria-hidden size={16} />
          {tr("Scroll sideways to see more team members")}
        </div>
      )}
    </section>
  );
}
