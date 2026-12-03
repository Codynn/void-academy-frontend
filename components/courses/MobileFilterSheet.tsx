"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { cn } from "@/lib/utils";
import { normal_poppins, poppins, semi_poppins } from "@/lib/fonts";

export type FilterDraft = {
  price: string; // "all" | "free" | "premium"
  difficulty: string | null; // null = All
  categories: string[];
};

const DEFAULT_DRAFT: FilterDraft = {
  price: "all",
  difficulty: null,
  categories: [],
};

const SNAPS = [0.5, 0.75, 0.92]; // fractions of viewport height
const CLOSE_BELOW = 0.3; // release under 30% of the screen to close
const CLOSE_DRAG_PX = 100; // or drag down more than this to close
const CLOSE_MS = 250; // keep in sync with duration-[250ms] below

const Pill = ({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={clsx(
      "px-5 py-2 rounded-full border text-sm transition-colors",
      active
        ? "bg-black dark:bg-[#454545] text-white dark:text-dark-text-2 border-black dark:border-[#f5f5f5] dark:border-dark-1"
        : "bg-white dark:bg-[#1f1f1f] dark:bg-dark-2 text-black dark:text-[#f5f5f5] dark:text-dark-text-2 border-gray-300 dark:border-[#454545] dark:border-dark-3",
    )}
  >
    {label}
  </button>
);

const Section = ({
  title,
  children,
  scrollable = false,
}: {
  title: string;
  children: React.ReactNode;
  scrollable?: boolean;
}) => (
  <div className="space-y-3">
    <p
      className={cn(
        "text-md font-medium text-black dark:text-[#f5f5f5] dark:text-dark-text-2",
        normal_poppins.className,
      )}
    >
      {title}
    </p>
    <div
      className={cn(
        "flex flex-wrap gap-2 text-md",
        scrollable && "max-h-[168px] overflow-y-auto overscroll-contain pr-1",
      )}
    >
      {children}
    </div>
  </div>
);

type Props = {
  open: boolean;
  onClose: () => void;
  categories: { _id: string; name: string }[];
  initial: FilterDraft;
  onApply: (draft: FilterDraft) => void;
};

export default function MobileFilterSheet({
  open,
  onClose,
  categories,
  initial,
  onApply,
}: Props) {
  const [draft, setDraft] = useState<FilterDraft>(initial);
  const [height, setHeight] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [closing, setClosing] = useState(false);
  const drag = useRef({ startY: 0, startH: 0 });

  const requestClose = (after?: () => void) => {
    if (closing) return;
    setDragging(false);
    setClosing(true); // triggers the slide-down
    setTimeout(() => {
      onClose();
      after?.();
    }, CLOSE_MS);
  };

  // Re-sync the draft, height and closing flag each time the sheet opens.
  useEffect(() => {
    if (open) {
      setDraft(initial);
      setHeight(window.innerHeight * 0.75);
      setClosing(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { startY: e.clientY, startH: height };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const maxH = window.innerHeight * SNAPS[SNAPS.length - 1];
    const next = drag.current.startH + (drag.current.startY - e.clientY);
    setHeight(Math.max(0, Math.min(maxH, next)));
  };

  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    const vh = window.innerHeight;
    const draggedDown = drag.current.startH - height;

    if (draggedDown > CLOSE_DRAG_PX || height < vh * CLOSE_BELOW) {
      requestClose();
      return;
    }

    const nearest = SNAPS.map((s) => s * vh)?.reduce((a, b) =>
      Math.abs(b - height) < Math.abs(a - height) ? b : a,
    );
    setHeight(nearest);
  };

  const toggleCategory = (name: string) =>
    setDraft((d) => ({
      ...d,
      categories: d.categories.includes(name)
        ? d.categories.filter((c) => c !== name)
        : [...d.categories, name],
    }));

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className={cn(
          "absolute inset-0 bg-black/40 animate-in fade-in transition-opacity duration-200",
          closing && "opacity-0",
        )}
        onClick={() => requestClose()}
      />

      {/* Sheet */}
      <div
        style={{
          height,
          transform: closing ? "translateY(100%)" : undefined,
        }}
        className={cn(
          "absolute inset-x-0 bottom-0 flex flex-col rounded-t-3xl bg-white dark:bg-[#1f1f1f] dark:bg-dark-2 animate-in slide-in-from-bottom duration-300",
          !dragging &&
            "transition-[height,transform] duration-[250ms] ease-out",
          poppins.className,
        )}
      >
        {/* Drag handle */}
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="flex shrink-0 cursor-grab touch-none justify-center py-3 active:cursor-grabbing"
        >
          <div className="h-1 w-10 rounded-full bg-gray-300 dark:bg-dark-3" />
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 pb-6 pt-2">
          <h3
            className={cn(
              "text-xl dark:text-dark-text-2",
              semi_poppins.className,
            )}
          >
            Filter By
          </h3>

          <Section title="Price">
            {["All", "Free", "Premium"].map((p) => {
              const val = p.toLowerCase();
              return (
                <Pill
                  key={p}
                  label={p}
                  active={draft.price === val}
                  onClick={() => setDraft((d) => ({ ...d, price: val }))}
                />
              );
            })}
          </Section>

          <Section title="Difficulty">
            <Pill
              label="All"
              active={draft.difficulty === null}
              onClick={() => setDraft((d) => ({ ...d, difficulty: null }))}
            />
            {["Easy", "Medium", "Hard"].map((level) => (
              <Pill
                key={level}
                label={level}
                active={draft.difficulty === level}
                onClick={() => setDraft((d) => ({ ...d, difficulty: level }))}
              />
            ))}
          </Section>

          {categories.length > 0 && (
            <Section title="Categories" scrollable>
              {categories.map((cat) => (
                <Pill
                  key={cat._id}
                  label={cat.name}
                  active={draft.categories.includes(cat.name)}
                  onClick={() => toggleCategory(cat.name)}
                />
              ))}
            </Section>
          )}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 gap-3 border-t border-gray-100 dark:border-neutral-600 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={() => setDraft(DEFAULT_DRAFT)}
            className="flex-1 rounded-full border border-gray-300 dark:border-[#454545] dark:border-neutral-600 py-3 text-sm font-medium"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => requestClose(() => onApply(draft))}
            className="flex-1 rounded-full bg-black dark:bg-[#454545] py-3 text-sm font-medium text-white"
          >
            Apply Filter
          </button>
        </div>
      </div>
    </div>
  );
}
