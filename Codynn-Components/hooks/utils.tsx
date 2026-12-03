import { useEffect } from "react";

export const useRemoveNextAndPrevBtns = (
  precedingElement: HTMLDivElement | null
) => {
  useEffect(() => {
    if (!precedingElement) return;

    const parent = precedingElement?.parentElement;
    parent?.lastElementChild && parent?.removeChild(parent?.lastElementChild);
  }, [precedingElement]);
};
