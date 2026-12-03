import { RefObject, useContext, useEffect } from "react";
import { CourseContext } from "./contextProvider/EditorToHtmlProvider";

export const useManageInitialAnsState = ({
  initialState,
}: {
  initialState: string;
}) => {
  const { setAnsState } = useContext(CourseContext);
  return useEffect(() => {
    setAnsState(initialState);

    return () => setAnsState("next");
  }, [setAnsState]);
};

export const useRemoveNextAndPrevBtns = ({
  finalPgRef,
}: {
  finalPgRef: RefObject<HTMLDivElement> | null;
}) =>
  useEffect(() => {
    if (!finalPgRef?.current) return;
    const parent = finalPgRef.current?.parentElement;
    // @ts-ignore
    // parent.lastElementChild.style.display = "none";

    // return () => {
    //   // @ts-ignore
    //   parent.lastElementChild.style.display = "flex";
    // };
  }, [finalPgRef?.current]);

export function removeContinueBtnSpacings(parentNode: HTMLElement | null) {
  if (!parentNode) {
    parentNode = document.getElementById("course-content");
    if (!parentNode) return;
  }
  const marginDivs = parentNode.querySelectorAll(".continue-btn");
  marginDivs.forEach((marginDiv) => {
    marginDiv.remove();
  });
}

export function isSucceedingElNextBtn(currentElement: any): any {
  if (currentElement?.classList?.contains("course-next-btn")) {
    return currentElement;
  } else if (currentElement?.classList?.contains("continue-btn")) {
    return isSucceedingElNextBtn(currentElement?.nextSibling);
  } else {
    return false;
  }
}
