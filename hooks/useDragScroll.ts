import { useEffect, useRef } from "react";

export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const drag = useRef({ down: false, moved: false, startX: 0, startScroll: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag.current = {
        down: true,
        moved: false,
        startX: e.clientX,
        startScroll: el.scrollLeft,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      const d = drag.current;
      if (!d.down) return;
      const dx = e.clientX - d.startX;

      // Only treat it as a drag after a small threshold, so normal clicks still work
      if (!d.moved && Math.abs(dx) < 5) return;
      if (!d.moved) {
        d.moved = true;
        el.setPointerCapture(e.pointerId);
        el.style.scrollBehavior = "auto"; // smooth-scroll would make dragging laggy
        el.style.cursor = "grabbing";
        el.style.userSelect = "none";
      }
      el.scrollLeft = d.startScroll - dx;
    };

    const end = (e: PointerEvent) => {
      const d = drag.current;
      if (!d.down) return;
      d.down = false;
      if (d.moved) {
        if (el.hasPointerCapture(e.pointerId))
          el.releasePointerCapture(e.pointerId);
        el.style.scrollBehavior = "";
        el.style.cursor = "";
        el.style.userSelect = "";
        // Keep `moved` true until the click event fires, so onClickCapture can swallow it
        setTimeout(() => (d.moved = false), 0);
      }
    };

    // Optional: mouse wheel scrolls horizontally
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if (el.scrollWidth <= el.clientWidth) return;
      e.preventDefault();
      el.scrollBy({ left: e.deltaY, behavior: "smooth" });
    };

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", end);
      el.removeEventListener("pointercancel", end);
      el.removeEventListener("wheel", onWheel);
    };
  }, []);

  // Stops a drag from also "clicking" the filter button under the cursor
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.stopPropagation();
      e.preventDefault();
    }
  };

  return { ref, onClickCapture };
}
