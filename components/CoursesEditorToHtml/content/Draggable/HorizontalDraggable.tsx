import { RxCross2 } from "react-icons/rx";
import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { DndContext } from "@dnd-kit/core";
import { Droppable } from "./Droppable";
import { Draggable } from "./Draggable";
import CourseBtn from "../../utils/CourseBtn";
import { isSucceedingElNextBtn, removeContinueBtnSpacings } from "../../utils";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import { CourseContext } from "../../contextProvider/EditorToHtmlProvider";
import { useRouter } from "next/navigation";
import { useRegisterProgress } from "@/services/Rquery/CourseQuery";

export default function HorizontalDraggable({ data }: { data: any }) {
  const [isDropped, setIsDropped] = useState(false);
  // const sortedData = useMemo(() => {
  //   const newData = [...data];
  //   // const afterSort;
  //   for (let i = 0; i < newData.length; i++) {
  //     for (let j = 0; j < newData.length; j++) {
  //       if (parseInt(newData[i].position) < parseInt(newData[j].position)) {
  //         const temp = newData[i];
  //         newData[i] = newData[j];
  //         newData[j] = temp;
  //       }
  //     }
  //   }
  //   return newData;
  // }, [data]);
  const [dropOrder, setDropOrder] = useState<number[]>(new Array(6).fill(0));
  const draggableElRefs = useRef<HTMLDivElement[]>([]);
  const droppableElRefs = useRef<HTMLDivElement[]>([]);

  const nextBtnRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const [courseId, lessonId, chapterId] = params.IDs as string[];

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const pageIndex: number = searchParams?.has("page")
    ? // @ts-ignore
      parseInt(searchParams?.get("page") - 1)
    : 0;

  const { chapterData, ansState, setAnsState } = useContext(CourseContext);
  const { mutate: registerProgress } = useRegisterProgress();

  useEffect(() => {
    if (!nextBtnRef.current) return;
    const element = isSucceedingElNextBtn(nextBtnRef.current?.nextSibling);
    element.style.display = "none";
    setAnsState("unselected");
    return () => {
      if (element) element.style.display = "flex";
      setAnsState("next");
    };
  }, []);

  useEffect(() => {
    const isBlockFilled = dropOrder.every((itemPos, i) => {
      return itemPos !== 0;
    });

    !isBlockFilled ? setAnsState("unselected") : setAnsState("selected");
  }, [dropOrder]);

  const handleNextPage = () => {
    // answerData?.displayFullSection && setAnswerData(null);
    if (pageIndex >= chapterData?.content.length - 1) return;

    if (ansState === "next") {
      const page = pageIndex + 1;
      router.replace(`${pathname}?nav=hide&page=${page + 1}`);
      nextBtnRef.current &&
        removeContinueBtnSpacings(nextBtnRef.current.parentElement);
      registerProgress({
        pageIndex,
        courseId,
        lessonId,
        chapterId,
      });
    } else if (ansState === "selected") {
      let isInOrder = true;
      dropOrder.forEach((itemPos, i) => {
        const isPosCorrect = itemPos === i + 1;

        if (!isPosCorrect || !isInOrder) isInOrder = false;
        if (!isPosCorrect) {
          droppableElRefs.current[i].style.backgroundColor = "#CD3232";
        } else {
          droppableElRefs.current[i].style.backgroundColor = "#AFAFAF";
        }
      });
      isInOrder && setAnsState("next");
    }
  };
  return (
    <>
      <DndContext onDragEnd={handleDragEnd}>
        <div className="flex flex-col items-center gap-12">
          <header className="font-semibold text-xl">
            Arrange the following in correct manner.
          </header>

          <div className="flex gap-2 flex-wrap">
            {draggableElRefs.current.length !== 0 &&
              draggableElRefs.current.map(
                (sortedElements: HTMLDivElement, i: number) => {
                  const dropItemPos = dropOrder[i];

                  return (
                    <Droppable key={i} dropId={`droppable-pos-${i + 1}`}>
                      <div
                        className={`h-[54px]  p-[9px]  bg-[#AFAFAF] rounded-[50px] flex items-center justify-start`}
                        style={{
                          boxShadow: "inset 0 4px 4px 0 #00000040",
                          minWidth: `${sortedElements?.offsetWidth + 25}px`,
                          width: "fit-content",
                        }}
                        ref={(el: HTMLDivElement) => {
                          if (!Array.isArray(droppableElRefs.current)) return;
                          droppableElRefs.current[i] = el;
                        }}
                      >
                        {dropOrder[i] !== 0 && (
                          <div className="rounded-[50px] text-lg flex gap-1 over items-center justify-start bg-[#D4D4D4] px-[7px] py-[5px] h-[37px] text-[#3f3f3f] dark:bg-[#333333] dark:text-[rgba(255,255,255,0.8)]">
                            <button
                              onClick={() => {
                                dropOrder.splice(i, 1, 0);
                                const newOrder = [...dropOrder];

                                setDropOrder(newOrder);
                              }}
                              className="cursor-pointer"
                            >
                              <RxCross2
                                size={13}
                                className="opacity-50 mt-[1px] border border-black dark:border-[#f5f5f5] rounded-full"
                              />
                            </button>
                            <span>
                              {
                                data?.find(
                                  (item: any) =>
                                    item?.position === dropItemPos.toString()
                                )?.item
                              }
                            </span>
                          </div>
                        )}
                      </div>
                    </Droppable>
                  );
                }
              )}
          </div>
          <div className="flex flex-wrap gap-[33px]">
            {Array.isArray(data) &&
              data.map((item: any, i) => {
                const isDropped = dropOrder.includes(parseInt(item.position));
                return (
                  <Draggable key={i} dragId={`draggable-pos-${item.position}`}>
                    <div
                      ref={(el: HTMLDivElement) => {
                        if (!Array.isArray(draggableElRefs.current)) return;
                        draggableElRefs.current[parseInt(item.position) - 1] =
                          el;
                      }}
                      className={`${isDropped ? "bg-[#EFEFEF] text-[#EFEFEF]" : "bg-[#D4D4D4] text-[#3f3f3f] "} rounded-[50px] text-lg flex gap-1 over items-center justify-center px-[7px] py-[5px] h-[37px] text-[#3f3f3f] font-medium dark:text-[rgba(255,255,255,0.8)]`}
                    >
                      <span>{item?.item}</span>
                    </div>
                  </Draggable>
                );
              })}
          </div>
        </div>
      </DndContext>
      <div
        ref={nextBtnRef}
        className="course-next-btn flex w-auto mt-16   mb-80 justify-center gap-5"
      >
        <button
          // onClick={handlePrevPage}
          className={`h-10 w-24 border border-black dark:border-[#f5f5f5] rounded-full text-black dark:text-[#f5f5f5]`}
        >
          Back
        </button>
        <CourseBtn ansState={ansState} handleNext={handleNextPage}></CourseBtn>
      </div>
    </>
  );

  function handleDragEnd(event: any) {
    if (event.over) {
      const correctPosition = parseInt(
        event.active.id.replace("draggable-pos-", "")
      );

      const dropPosition = parseInt(
        event.over.id.replace("droppable-pos-", "")
      );

      dropOrder.splice(dropPosition - 1, 1, correctPosition);
      const newOrder = [...dropOrder];

      setDropOrder(newOrder);
    }
  }
}

// [1,2,3,].every(num => [1,2,3,4].includes(num))
