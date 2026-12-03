import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

export function Draggable({ dragId, children }: any) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: dragId,
    // id: "draggable2",
  });
  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        // transform: CSS.Transform.toString(transform),
        // asdf: CSS.
      }
    : undefined;

  return (
    <button ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {children}
    </button>
  );
}
