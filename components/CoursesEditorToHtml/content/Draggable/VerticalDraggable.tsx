import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { DndContext, DragOverlay } from "@dnd-kit/core";
import { SortableContext, useSortable, arrayMove } from "@dnd-kit/sortable";
import CourseBtn from "../../utils/CourseBtn";
import { CourseContext } from "../../contextProvider/EditorToHtmlProvider";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { isSucceedingElNextBtn, removeContinueBtnSpacings } from "../../utils";
import useAudio from "../../audio/Audios";
// import { buttonAudio, errorAudio } from "../../audio/Audios";

export default function VerticalDraggable({ data }: { data: any }) {
  const { buttonAudio, errorAudio } = useAudio();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const draggableItems = useMemo(() => {
    return data.map((item: any) => item.item);
  }, [data]);
  const [items, setItems] = useState(draggableItems);
  const [activeId, setActiveId] = useState<any>(null);
  const { chapterData, ansState, setAnsState } = useContext(CourseContext);
  const pageIndex: number = searchParams?.has("page")
    ? // @ts-ignore
      parseInt(searchParams?.get("page") - 1)
    : 0;

  const nextBtnRef = useRef<HTMLDivElement>(null);
  const activeIndex = activeId ? items.indexOf(activeId) : -1;

  useEffect(() => {
    if (!nextBtnRef.current) return;
    const element = isSucceedingElNextBtn(nextBtnRef.current?.nextSibling);
    element.style.display = "none";
    setAnsState("selected");

    return () => {
      if (element) element.style.display = "flex";
      setAnsState("next");
    };
  }, []);

  const handleNextPage = () => {
    // answerData?.displayFullSection && setAnswerData(null);
    if (pageIndex >= chapterData?.content.length - 1) return;

    if (ansState === "next") {
      const page = pageIndex + 1;
      router.replace(`${pathname}?nav=hide&page=${page + 1}`);
      buttonAudio?.play();
      nextBtnRef.current &&
        removeContinueBtnSpacings(nextBtnRef.current.parentElement);
    } else if (ansState === "selected") {
      // const isInOrder = items.every(
      //   (item: string, i: number) =>
      //     data.find((orignalItem: any) => orignalItem.item === item)
      //       .position === item
      // );

      const isInOrder = data.every(
        (orignalItem: any, i: number) => orignalItem.position === items[i],
      );

      if (!isInOrder) {
        errorAudio?.play();
        return;
      }

      buttonAudio?.play();
      setAnsState("next");
    }
  };

  const handlePrevPage = () => {
    if (pageIndex > 0) {
      buttonAudio?.play();
      const page = pageIndex + 1;
      router.replace(`${pathname}?nav=hide&page=${page - 1}`);
      nextBtnRef.current?.parentElement &&
        removeContinueBtnSpacings(nextBtnRef.current?.parentElement);
    }
  };
  return (
    <>
      <h1 className="font-semibold mb-[30px] text-2xl">
        Arrange the following in correct manner.
      </h1>
      <DndContext
        onDragStart={(event) => setActiveId(event?.active?.id)}
        onDragEnd={(event) => {
          setItems((items: any) => {
            if (event?.active?.id !== event?.over?.id) {
              const dragIndex = items.findIndex(
                (value: any) => value === event?.active?.id,
              );
              const hoverIndex = items.findIndex(
                (value: any) => value === event?.over?.id,
              );

              return arrayMove(items, dragIndex, hoverIndex);
            }

            return items;
          });
        }}
        // modifiers={[restrictToVerticalAxis]}
      >
        <SortableContext items={items}>
          <div className="flex mb-[30px] flex-col max-w-[426px] w-full gap-7 mx-auto">
            {items.map((item: any) => (
              <Card key={item} id={item} activeIndex={activeIndex} />
            ))}
          </div>
        </SortableContext>

        <DragOverlay>
          {activeId && (
            <div
              className={`bg-[#ebebeb] border-[0.4px] border-black dark:border-[#f5f5f5] rotate-6 max-w-[426px] cursor-pointer w-full h-[40px] first-letter:  text-[#3f3f3f] text-lg flex  items-center justify-center text-medium rounded-[25px] py-[10px] px-[15px] dark:bg-[#333333] dark:text-[rgba(255,255,255,0.8)] `}
            >
              {activeId}
            </div>
          )}
        </DragOverlay>
      </DndContext>
      <div
        ref={nextBtnRef}
        className="course-next-btn flex w-auto mt-16   mb-80 justify-center gap-5"
      >
        <button
          onClick={handlePrevPage}
          className={`h-10 w-24 border border-black dark:border-[#f5f5f5] rounded-full text-black dark:text-[#f5f5f5]`}
        >
          Back
        </button>
        <CourseBtn ansState={ansState} handleNext={handleNextPage}></CourseBtn>
      </div>
    </>
  );
}

const Card = ({ id, activeIndex }: any) => {
  const {
    listeners,
    attributes,
    setNodeRef,
    transition,
    transform,
    active,
    isSorting,
    index,
    over,
  } = useSortable({
    id,
  });

  const isActive = active?.id === id;
  const insertPosition =
    over?.id === id ? (index > activeIndex ? 1 : -1) : undefined;

  const style = {
    transition,
    width: 200,
    padding: 20,
    backgroundColor: "#3399ff",
    border: "1px solid #e1e1e1",
    textAlign: "center",
    position: "relative",
    color: "white",
    transform: isSorting
      ? undefined
      : transform
        ? `translate3d(${transform.x}px, ${transform.y}px, 0px)`
        : undefined,
    opacity: isActive ? 0.8 : 1,
  };

  return (
    <>
      {insertPosition === -1 && (
        <>
          <div
            className={`bg-[#D8D8D8] border-dashed border border-[#ADADAD] max-w-[426px] cursor-pointer w-full h-10 text-[#3f3f3f] text-lg flex  items-center justify-center text-medium rounded-[25px] py-[10px] px-[15px] dark:bg-[#333333] dark:border-[#454545] dark:text-[rgba(255,255,255,0.8)]`}
          ></div>
        </>
      )}
      <div
        ref={setNodeRef}
        className={`${isActive ? "min-h-0 box-border -mb-7" : "bg-[#ebebeb] py-[10px] px-[15px]"} max-w-[426px] max-h-10 cursor-pointer w-full text-[#3f3f3f] text-lg flex items-center justify-center text-medium rounded-[25px] dark:text-[rgba(255,255,255,0.8)]`}
        {...listeners}
        {...attributes}
      >
        {!isActive && id}
      </div>
      {insertPosition === 1 && (
        <>
          <div
            className={`bg-[#D8D8D8] border-dashed border border-[#ADADAD] h-10 max-w-[426px] cursor-pointer w-full text-[#3f3f3f] text-lg flex  items-center justify-center text-medium rounded-[25px] py-[10px] px-[15px] dark:bg-[#333333] dark:border-[#454545] dark:text-[rgba(255,255,255,0.8)]`}
          ></div>
        </>
      )}
    </>
  );
};
