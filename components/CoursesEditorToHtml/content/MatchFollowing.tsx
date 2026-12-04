import { useContext, useEffect, useRef, useState } from "react";
import "./MatchFollowing.css";
import {
  removeContinueBtnSpacings,
  useManageInitialAnsState,
  useRemoveNextAndPrevBtns,
} from "../utils";
import CourseBtn from "../utils/CourseBtn";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { CourseContext } from "../contextProvider/EditorToHtmlProvider";
import { useRegisterProgress } from "@/services/Rquery/CourseQuery";
import useAudio from "../audio/Audios";
import XPShow from "../utils/XPShow";
import { ChevronLeft, GripVertical } from "lucide-react";
import { useSection } from "@/contexts/SectionProvider";
import { useChapterStats } from "@/contexts/ChapterStatsProvider";
// import { buttonAudio, finalPageAudio, errorAudio } from "../audio/Audios";

export function MatchFollowing({ data: { leftItems = [], rightItems = [] } }: any) {
  const { buttonAudio, finalPageAudio, errorAudio } = useAudio();
  const [rItems, setRItems] = useState<any>();
  const [dragIndex, setDragIndex] = useState<any>({ index: -1, item: {} });
  const [ansState, setAnsState] = useState<"next" | "selected" | "try-again">(
    "selected"
  );

  const { recordAttempt, addXp } = useChapterStats();
  const linesRef = useRef<HTMLDivElement[]>([]);
  const matchFollowingRef = useRef<HTMLDivElement>(null);
  const rItemsRef = useRef<HTMLDivElement[]>([]);
  const lItemsRef = useRef<HTMLDivElement[]>([]);
  const [gainedXp, setGainedXp] = useState<number>(0);
  const [allCorrect, setAllCorrect] = useState(false);

  const {
    // ansState,
    answerData,
    chapterData,
    setAnswerData,
    ansOptionsRef,
    // setAnsState,
  } = useContext(CourseContext);

  const { IDs } = useParams();
  const [courseId, lessonId, chapterId] = IDs as string[];

  const router = useRouter();

  useEffect(() => {
    if (Array.isArray(rightItems)) setRItems([...rightItems]);
  }, [rightItems]);

  useManageInitialAnsState({ initialState: "selected" });
  useRemoveNextAndPrevBtns({ finalPgRef: matchFollowingRef });

  const searchParams = useSearchParams();
  const pathname = usePathname();

  const { mutate: registerProgress } = useRegisterProgress();

  const pageIndex: number = searchParams?.has("page")
    ? // @ts-ignore
      parseInt(searchParams?.get("page") - 1)
    : 0;

  const handlePrevPage = () => {
    if (pageIndex > 0) {
      const page = pageIndex + 1;
      const highestPage = Number(searchParams.get("highestPage"));
      buttonAudio?.play();
      router.replace(
        `${pathname}?nav=hide&page=${page - 1}&highestPage=${highestPage}`
      );
      removeContinueBtnSpacings(
        matchFollowingRef.current?.parentElement as HTMLElement
      );
    }
  };

  const handleNextPage = () => {
    if (ansState === "next") {
      const page = pageIndex + 1;
      buttonAudio?.play();

      const updatedHighestPage = Math.max(
        Number(searchParams.get("highestPage")),
        page + 1
      );

      router.replace(
        `${pathname}?nav=hide&page=${page + 1}&highestPage=${updatedHighestPage}`
      );

      matchFollowingRef.current &&
        removeContinueBtnSpacings(matchFollowingRef.current.parentElement);
    } else if (ansState === "selected") {
      leftItems.forEach((item: any, i: number) => {
        if (!linesRef?.current[i]) return;

        linesRef.current[i].style.width = "100%";
        const isCorrect = item.matchId === rItems[i].matchId;
        if (!isCorrect) {
          lItemsRef.current[i].style.backgroundColor = "#CD3232";
          lItemsRef.current[i].style.color = "#ffffff";
          const lDotEl = lItemsRef.current[i].querySelector(".inner-dot");
          // @ts-ignore
          if (lDotEl) lDotEl.style.backgroundColor = "#CD3232";

          rItemsRef.current[i].style.backgroundColor = "#CD3232";
          rItemsRef.current[i].style.color = "#ffffff";
          const rDotEl = rItemsRef.current[i].querySelector(".inner-dot");
          // @ts-ignore
          if (rDotEl) rDotEl.style.backgroundColor = "#CD3232";

          linesRef.current[i].style.borderColor = "#CD3232";
        } else {
          linesRef.current[i].style.borderColor = "#000000";
        }
      });
      const isMatchFollowingTrue = leftItems.every(
        (item: any, i: number) => item.matchId === rItems[i].matchId
      );
      recordAttempt("matchTheFollowing", isMatchFollowingTrue);
      if (!isMatchFollowingTrue) {
        errorAudio?.play();
        setAnsState("try-again");
        return;
      }
      setAllCorrect(true);
      linesRef.current.forEach((line) => {
        if (line) line.style.borderColor = "#05BE01";
      });
      registerProgress(
        {
          pageIndex: pageIndex,
          courseId,
          lessonId,
          chapterId,
          increaseXP: true,
        },
        {
          onSuccess: (data) => {
            const xp = data?.data?.xpGained ?? 0;
            setGainedXp(xp);
            addXp(xp);
          },
        }
      );
      buttonAudio?.play();
      setAnsState("next");
    } else if (ansState === "try-again") {
      leftItems.forEach((item: any, i: number) => {
        if (!linesRef?.current[i]) return;

        linesRef.current[i].style.width = "90%";
        lItemsRef.current[i].style.backgroundColor = "#eaeaea";
        lItemsRef.current[i].style.color = "#000000";
        rItemsRef.current[i].style.backgroundColor = "#eaeaea";
        rItemsRef.current[i].style.color = "#000000";

        const lDotEl = lItemsRef.current[i].querySelector(".inner-dot");
        const rDotEl = rItemsRef.current[i].querySelector(".inner-dot");

        // @ts-ignore
        if (lDotEl) lDotEl.style.backgroundColor = "#000000";
        // @ts-ignore
        if (rDotEl) rDotEl.style.backgroundColor = "#000000";

        linesRef.current[i].style.borderColor = "#000000";
      });
      setAllCorrect(false);
      setAnsState("selected");
    }
  };

  const {
    currentIndex,
    totalLength,
    setCurrentIndex,
    setShowContinue,
    showContinue,
  } = useSection();

  useEffect(() => {
    setShowContinue((prev) => false);
  }, []);

  const handleBack = () => {
    if (currentIndex === 0) {
      handlePrevPage();
      return;
    }
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div>
      {(
        <div ref={matchFollowingRef}>
          <p className="mx-auto w-fit font-semibold text-2xl mb-11">
            Arrange the following in correct manner
          </p>
          <div className="grid grid-cols-3 grid-rows-4 justify-center gap-y-4 ">
            {leftItems?.map((item: any, i: any) => (
              <div
                key={item?.matchId}
                className={`flex px-4 text-wrap items-center  justify-center rounded-3xl h-auto min-w-[280px] bg-[#eaeaea] flex-col py-2 gap-5 relative grid-start col-start-1 col-end-2 dark:bg-[#333333]`}
                style={{ gridRowStart: i + 1, gridRowEnd: i + 2 }}
                ref={(element: any) => {
                  element && (lItemsRef.current[i] = element);
                }}
              >
                {item?.item}
                <span className="h-[22px]  w-[22px] absolute bg-black dark:bg-[#454545] rounded-full top-1/2 -translate-y-1/2 translate-x-1/2 right-0 flex items-center justify-center">
                  <span className="h-[10px] flex justify-center items-center w-[10px] bg-white dark:bg-[#1f1f1f] rounded-full">
                    <span className="inner-dot w-[4.5px] h-[4.5px] bg-black dark:bg-[#454545] rounded-full"></span>
                  </span>
                </span>
              </div>
            ))}
            {[...Array(leftItems?.length)].map((_, i) => {
              return (
                <div
                  // @ts-ignore
                  ref={(element) => {
                    element && (linesRef.current[i] = element);
                  }}
                  key={i}
                  className={`border-y-[0.7px] z-10 border-black dark:border-[#f5f5f5] w-[90%] self-center`}
                ></div>
              );
            })}
            {rItems?.map((item: any, i: any) => (
              <div
                key={i}
                className="flex text-wrap items-center justify-center hover:cursor-grab rounded-3xl h-auto min-w-[270px] bg-[#eaeaea] flex-col gap-5 relative cursor-pointer col-start-3 col-end-4 px-4 dark:bg-[#333333]"
                style={{ gridRowStart: i + 1, gridRowEnd: i + 2 }}
                onDragStart={(e) => {
                  e.currentTarget.classList.add("dragging");
                  if (linesRef.current)
                    linesRef.current[i].style.opacity = "0.5";

                  setDragIndex((prev: any) => ({
                    ...prev,
                    index: i,
                    item: item,
                  }));
                }}
                onDragEnd={(e) => {
                  e.currentTarget.classList.remove("dragging");
                  if (linesRef.current && linesRef.current[i])
                    linesRef.current[i].style.opacity = "1";
                }}
                ref={(element) => {
                  element && (rItemsRef.current[i] = element);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.currentTarget.classList.add("drag-target-highlight");
                  if (
                    e.currentTarget.classList.contains("drag-over-before") ||
                    e.currentTarget.classList.contains("drag-over-after")
                  )
                    return;

                  if (dragIndex.index < i) {
                    e.currentTarget.classList.add("drag-over-after");
                  } else if (dragIndex.index > i) {
                    e.currentTarget.classList.add("drag-over-before");
                  }
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  e.currentTarget.classList.remove("drag-over-before");
                  e.currentTarget.classList.remove("drag-over-after");
                  e.currentTarget.classList.remove("drag-target-highlight");
                }}
                onDrop={(e) => {
                  e.currentTarget.classList.remove("drag-over-before");
                  e.currentTarget.classList.remove("drag-over-after");
                  e.currentTarget.classList.remove("drag-target-highlight");

                  if (dragIndex.index < i) {
                    const newRightItems = [...rItems];
                    newRightItems.splice(i + 1, 0, dragIndex.item);
                    newRightItems.splice(dragIndex.index, 1);
                    setRItems(newRightItems);
                  }
                  if (dragIndex.index > i) {
                    const newRightItems = [...rItems];
                    newRightItems.splice(i, 0, dragIndex.item);
                    newRightItems.splice(dragIndex.index + 1, 1);

                    setRItems(newRightItems);
                  }
                }}
                draggable
              >
                {item?.item}
                <span className="h-[22px] w-[22px] absolute bg-black dark:bg-[#454545] rounded-full  top-1/2 -translate-y-1/2 -translate-x-1/2 left-0 flex items-center justify-center">
                  <span className="h-[10px] flex justify-center items-center w-[10px] bg-white dark:bg-[#1f1f1f] rounded-full">
                    <span className="inner-dot w-[4.5px] h-[4.5px] bg-black dark:bg-[#454545] rounded-full"></span>
                  </span>
                </span>

                <GripVertical className="absolute right-2" size={16} />
              </div>
            ))}
          </div>
          {allCorrect && (
            <p className="mt-8 text-center">
              <span className="text-[#05BE01] font-semibold">Correct!</span>{" "}
              All matches are right. Well done
            </p>
          )}
        </div>
      )}
      {gainedXp ? <XPShow gainedXp={gainedXp} /> : null}
      {currentIndex + 1 === totalLength && (
        <div className="flex justify-end">

        
        <div className="flex w-auto mt-5 justify-center gap-3 fixed bottom-0 mb-4">
          <button
            onClick={handleBack}
            className={`${
              answerData?.displayFullSection && "text-white"
            }  h-10 w-fit px-2 border flex items-center justify-center border-black dark:border-[#f5f5f5] rounded-2xl`}
          >
            <ChevronLeft />
          </button>
          <button
            onClick={handleNextPage}
            className={` flex items-center sm:text-base gap-2 transition-all bg-black dark:bg-[#454545] px-7  justify-center py-2  min-w-[120px] p-0 rounded-xl text-white duration-800`}
          >
            {ansState === "selected"
              ? "Check"
              : ansState === "try-again"
                ? "Try Again"
                : "Next"}
          </button>
        </div>
        </div>
      )}
      {currentIndex + 1 === totalLength && <div className="hidden">fjdlf</div>}
    </div>
  );
}

{
  /* <p className="mx-auto w-fit font-semibold text-2xl mb-11">
Arrange the following in correct manner
</p>
<div className="flex justify-center gap-60 ">
<div className="flex flex-col gap-5">
  {leftItems?.map((item: any, i: any) => (
    <div
      key={item.matchId}
      className="flex items-center justify-center rounded-3xl h-10 min-w-[290px] bg-[#eaeaea] flex-col gap-5 relative dark:bg-[#333333]"
    >
      {item.item}
      <span className="h-[22px] w-[22px] absolute bg-black dark:bg-[#454545] rounded-full top-1/2 -translate-y-1/2 translate-x-1/2   right-0 flex items-center justify-center">
        <span className="h-[10px] flex justify-center items-center w-[10px] bg-white dark:bg-[#1f1f1f] rounded-full">
          <span className="w-[4.5px] h-[4.5px] bg-black dark:bg-[#454545] rounded-full"></span>
        </span>
      </span>
    </div>
  ))}
</div>
<div className="flex flex-col gap-5">
  {leftItems?.map((item: any, i: any) => (
    <div
      key={item.matchId}
      className="flex items-center justify-center rounded-3xl h-10 min-w-[290px] bg-[#eaeaea] flex-col gap-5 relative dark:bg-[#333333]"
    >
      {item?.item}
      <span className="h-[22px] w-[22px] absolute bg-black dark:bg-[#454545] rounded-full top-1/2 -translate-y-1/2 -translate-x-1/2 left-0 flex items-center justify-center">
        <span className="h-[10px] flex justify-center items-center w-[10px] bg-white dark:bg-[#1f1f1f] rounded-full">
          <span className="w-[4.5px] h-[4.5px] bg-black dark:bg-[#454545] rounded-full"></span>
        </span>
      </span>
    </div>
  ))}
</div>
</div>
</div> */
}
