import { getExplanation } from "@/lib/explanation";
import React, { useContext, useEffect, useRef, useState } from "react";
import { GoTriangleLeft, GoTriangleRight } from "react-icons/go";
import { CourseContext } from "../contextProvider/EditorToHtmlProvider";
import CourseBtn from "../utils/CourseBtn";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import {
  isSucceedingElNextBtn,
  removeContinueBtnSpacings,
  useManageInitialAnsState,
} from "../utils";
import { useRegisterProgress } from "@/services/Rquery/CourseQuery";
import useAudio from "../audio/Audios";
import XPShow from "../utils/XPShow";
import clsx from "clsx";
import { useSection } from "@/contexts/SectionProvider";
import { ChevronLeft } from "lucide-react";
import toast from "react-hot-toast";
// import { buttonAudio, errorAudio } from "../audio/Audios";

export function TrueFalse({ data }: { data: any }) {
  const { buttonAudio, errorAudio, finalPageAudio } = useAudio();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const { IDs } = useParams();
  const [courseId, lessonId, chapterId] = IDs as string[];

  const pageIndex: number = searchParams?.has("page")
    ? // @ts-ignore
      parseInt(searchParams?.get("page") - 1)
    : 0;

  const [ans, setAns] = useState<string>("");
  const [elColor, setElColor] = useState<string>();
  const nextBtnRef = useRef<HTMLDivElement>(null);
  const [gainedXp, setGainedXp] = useState<number>(0);
  const [isCorrect, setIsCorrect] = useState(false);
  const [errorCount, setErrorCount] = useState<number>(0);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const { chapterData, ansState, setAnsState } = useContext(CourseContext);

  const { mutate: registerProgress } = useRegisterProgress();

  useManageInitialAnsState({ initialState: "unselected" });

  const handleNextPage = () => {
    // answerData?.displayFullSection && setAnswerData(null);

    if (pageIndex >= chapterData?.content.length - 1) return;

    if (ansState === "unselected") {
      toast.error("Choose true or false to continue.");
      return;
    }

    if (ansState === "next") {
      const page = pageIndex + 1;
      buttonAudio?.play();
      const updatedHighestPage = Math.max(
        Number(searchParams.get("highestPage")),
        page + 1,
      );
      router.replace(
        `${pathname}?nav=hide&page=${page + 1}&highestPage=${updatedHighestPage}`,
      );

      nextBtnRef.current &&
        removeContinueBtnSpacings(nextBtnRef.current.parentElement);
    } else if (ansState === "selected") {
      if (ans === data.correctAns) {
        registerProgress(
          {
            pageIndex: pageIndex,
            courseId,
            lessonId,
            chapterId,
            increaseXP: errorCount === 0 ? true : false,
          },
          {
            onSuccess: (data) => {
              setGainedXp(data?.data?.xpGained ?? 0);
            },
          },
        );
        setAnsState("next");
        setElColor("green");
        setIsCorrect(true);
        finalPageAudio?.play();
      } else {
        errorAudio?.play();
        setErrorCount((prev) => prev + 1);
        console.log("is red");
        setElColor("red");
      }
    }
  };

  const handlePrevPage = () => {
    if (pageIndex > 0) {
      buttonAudio?.play();
      const page = pageIndex + 1;
      const highestPage = Number(searchParams.get("highestPage"));
      router.replace(
        `${pathname}?nav=hide&page=${page - 1}&highestPage=${highestPage}`,
      );
      nextBtnRef.current?.parentElement &&
        removeContinueBtnSpacings(nextBtnRef.current?.parentElement);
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

  useEffect(() => {
    console.log(data);
  }, [data]);
  return (
    <div className="flex flex-col items-center">
      {(
        <>
          <div className="my-8 space-y-6">
            <p className="font-semibold text-[22px] leading-8 ">
              {data?.question}
            </p>
            <div className="flex justify-center gap-7">
              <button
                onClick={() => {
                  if (isCorrect) return;
                  setAnsState("selected");
                  setElColor("");
                  setAns("true");
                }}
                className={`${ans === "true" ? "text-[#56E08D]" : "text-[#4E4E4E]"}`}
              >
                True
              </button>
              <div
                className={`${elColor === "red" ? "border-[#ff3b30]" : "border-black dark:border-[#f5f5f5]"} w-0 relative h-20 border border-black dark:border-[#f5f5f5]`}
              >
                <div
                  className={`${elColor === "red" ? "bg-[#FF3B30]" : "bg-black dark:bg-[#454545]"} w-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6  rounded-full flex items-center justify-center`}
                >
                  <span
                    className={`${ans === "true" ? "block" : "hidden"} ${elColor === "red" ? "text-[#ff3b30]" : "text-black dark:text-[#f5f5f5]"} absolute left-0 -translate-x-[9px]`}
                  >
                    <GoTriangleLeft />
                  </span>
                  <span
                    className={`${ans === "false" ? "block" : "hidden"} ${elColor === "red" ? "text-[#ff3b30]" : "text-black dark:text-[#f5f5f5]"} absolute right-0 translate-x-[9px]`}
                  >
                    <GoTriangleRight />
                  </span>
                  <div className="rounded-full bg-white dark:bg-[#1f1f1f] w-[9px] h-[9px]"></div>
                </div>
              </div>
              <button
                onClick={() => {
                  if (isCorrect) return;
                  setAnsState("selected");
                  setElColor("");
                  setAns("false");
                }}
                className={`${ans === "false" ? "text-[#E05656]" : "text-[#4E4E4E]"}`}
              >
                False
              </button>
            </div>
          </div>
          {isCorrect ? (
            <p className="opacity-100">
              <span className="text-[#05BE01] whitespace-pre font-semibold">
                Correct!
              </span>{" "}
              Well done
            </p>
          ) : (
            <p className={`${elColor === "red" ? "opacity-100" : "opacity-0"}`}>
              <span className={`text-[#CD3232] whitespace-pre`}>Incorrect!</span>{" "}
              try again
            </p>
          )}
        </>
      )}
      {gainedXp ? <XPShow gainedXp={gainedXp} /> : null}

      <div
        className={clsx(
          "max-w-[450px] w-[450px]   text-justify font-poppins border border-[#3F3F3F] gap-1.5 rounded-xl px-2 py-2 dark:border-[#f5f5f5]",
          "transition-all duration-700 ease-out",
          showExplanation
            ? "h-fit opacity-100 mt-8 translate-y-0 border-[#3F3F3F] scale-100 dark:border-[#f5f5f5]"
            : "h-0 opacity-0 translate-y-5 border-0 scale-95 -z-10",
        )}
      >
        <h3 className="font-semibold text-xl text-black dark:text-[#f5f5f5]">Explanation:</h3>
        <p>{getExplanation(data?.explanation)}</p>
      </div>
      {currentIndex + 1 === totalLength && (
        <div className="flex justify-end w-full">
          <div
            ref={nextBtnRef}
            className="course-next-btn flex w-auto mt-8 mb-4 justify-center bottom-0 fixed gap-3"
          >
            {errorCount !== 0 && getExplanation(data?.explanation) && (
              <button
                onClick={() => setShowExplanation(true)}
                className={`h-10 px-3 border border-black dark:border-[#f5f5f5] rounded-full text-black dark:text-[#f5f5f5]`}
              >
                View Explanation
              </button>
            )}
            <button
              onClick={handleBack}
              className={`h-10 w-fit px-2 border flex items-center justify-center border-black dark:border-[#f5f5f5] rounded-2xl`}
            >
              <ChevronLeft />
            </button>
            <CourseBtn
              ansState={ansState}
              handleNext={handleNextPage}
            ></CourseBtn>
          </div>
        </div>
      )}
    </div>
  );
}
