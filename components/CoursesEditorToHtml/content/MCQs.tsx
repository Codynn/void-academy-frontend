import { getExplanation } from "@/lib/explanation";
import {
  Dispatch,
  MutableRefObject,
  SetStateAction,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  removeContinueBtnSpacings,
  useManageInitialAnsState,
  useRemoveNextAndPrevBtns,
} from "../utils";
import CourseBtn from "../utils/CourseBtn";
import { CourseContext } from "../contextProvider/EditorToHtmlProvider";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import useAudio from "../audio/Audios";
import { useRegisterProgress } from "@/services/Rquery/CourseQuery";
import { semi_poppins } from "@/lib/fonts";
import confetti from "canvas-confetti";
import XPShow from "../utils/XPShow";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { set } from "date-fns";
import clsx from "clsx";
import { ChevronLeft } from "lucide-react";
import { useSection } from "@/contexts/SectionProvider";
import { useChapterStats } from "@/contexts/ChapterStatsProvider";
import toast from "react-hot-toast";
// import { buttonAudio, errorAudio } from "../audio/Audios";
// import "./MCQs.css";

export function MCQs({
  id,
  data,
  setAnswerData,
  params,
}: {
  id: number;
  data: any;
  setAnswerData: Dispatch<SetStateAction<AnswerDataType>>;
  params: { IDs: string[] };
}) {
  console.log(params);
  console.log(data);
  const { buttonAudio, errorAudio } = useAudio();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const [selectedAns, setSelectedAns] = useState<string>();
  const [selectedAnsIndex, setSelectedAnsIndex] = useState<number>();
  const { chapterData, ansState, setAnsState } = useContext(CourseContext);
  const nextBtnRef = useRef<HTMLDivElement>(null);
  const ansOptionsRef = useRef<HTMLDivElement[] | null[]>([null]);
  const [gainedXp, setGainedXp] = useState<number>(0);
  const [errorCount, setErrorCount] = useState<number>(0);
  const { recordAttempt, addXp } = useChapterStats();
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const selectedElement = useRef<HTMLButtonElement | null>(null);
  const finalPgRef = useRef<HTMLDivElement>(null);
  const pageIndex: number = searchParams?.has("page")
    ? // @ts-ignore
      parseInt(searchParams?.get("page") - 1)
    : 0;
  const correctAnsRefs = useRef<HTMLDivElement[] | null[]>([null]);

  useManageInitialAnsState({ initialState: "unselected" });

  const { IDs } = useParams();
  const [courseId, lessonId, chapterId] = IDs as string[];

  const { mutate: registerProgress } = useRegisterProgress();

  useEffect(() => {
    setAnswerData({ ...data, selectedAns });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAns]);
  useRemoveNextAndPrevBtns({ finalPgRef: finalPgRef });

  const handleNextPage = () => {
    if (ansState === "unselected") {
      toast.error("Select an answer to continue.");
      return;
    }
    if (pageIndex >= chapterData?.content.length - 1) return;

    ansOptionsRef.current.map((ansOptionRef) => {
      if (ansOptionRef) ansOptionRef.style.opacity = "0";
    });
    if (ansState === "next") {
      const page = pageIndex + 1;
      const updatedHighestPage = Math.max(
        Number(searchParams.get("highestPage")),
        page + 1,
      );
      router.replace(
        `${pathname}?nav=hide&page=${page + 1}&highestPage=${updatedHighestPage}`,
      );

      buttonAudio?.play();
      nextBtnRef.current &&
        removeContinueBtnSpacings(nextBtnRef.current.parentElement);
    } else if (ansState === "selected") {
      if (ansOptionsRef?.current && selectedAnsIndex !== undefined)
        // @ts-ignore
        ansOptionsRef.current[selectedAnsIndex].style.opacity = "1";

      const isCorrect = data.correctAns === selectedAns;
      recordAttempt("MCQs", isCorrect);
      if (!isCorrect) {
        setErrorCount((prev) => prev + 1);
        errorAudio?.play();
        return;
      }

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
            const xp = data?.data?.xpGained ?? 0;
            setGainedXp(xp);
            addXp(xp);
          },
        },
      );

      buttonAudio?.play();
      setAnsState("next");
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
  return (
    <div className="flex flex-col items-center gap-5  w-full">
      {!gainedXp ? (
        <div
          ref={finalPgRef}
          className="w-full  flex flex-col justify-between h-auto align-items items-center"
        >
          {/* mcq question */}
          <h1 className="text-2xl font-medium text-black dark:text-[#f5f5f5] flex justify-center">
            {data?.question}
          </h1>

          {/* options */}
          <div className="flex flex-col w-full sm:w-auto">
            {data?.options?.map((opt: string, i: number) => (
              <button
                key={i}
                className={`${
                  selectedAns === opt
                    ? "bg-[#D4D4D4] border-[#D4D4D4]"
                    : "bg-transparent"
                } flex-1 border sm:min-w-[452px] border-[#3F3F3F] transition-colors duration-300 rounded-3xl px-4 font-medium min-h-10 h-auto flex justify-center items-center text-[#3F3F3F] text-opacity-80 text-lg overflow-hidden mt-4 relative dark:border-[#f5f5f5] dark:text-[rgba(255,255,255,0.8)]`}
                onClick={() => {
                  setAnsState("selected");
                  setSelectedAns(opt);
                  setSelectedAnsIndex(i);
                }}
              >
                {opt}
                {opt === data.correctAns ? (
                  <div
                    ref={(correctAnsRef) => {
                      ansOptionsRef?.current
                        ? (ansOptionsRef.current[i] = correctAnsRef)
                        : "";
                    }}
                    className={`transition-opacity opacity-0 duration-500 absolute w-full h-full rounded-xl bg-[#47d247] font-medium text-xl text-white flex justify-center items-center`}
                  >
                    Correct Answer
                  </div>
                ) : (
                  <div
                    ref={(correctAnsRef) => {
                      ansOptionsRef?.current
                        ? (ansOptionsRef.current[i] = correctAnsRef)
                        : "";
                    }}
                    className="transition-opacity opacity-0 duration-500 absolute w-full h-full rounded-xl bg-[#cd3232] font-medium text-xl text-white flex justify-center items-center"
                  >
                    Incorrect Answer
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <XPShow gainedXp={gainedXp} />
      )}
      <div
        className={clsx(
          "max-w-[450px] w-[450px] text-justify font-poppins border border-[#3F3F3F] gap-1.5 rounded-xl px-2 py-2 dark:border-[#f5f5f5]",
          "transition-all duration-700 ease-out",
          showExplanation
            ? "h-fit opacity-100 translate-y-0 border-[#3F3F3F] scale-100 dark:border-[#f5f5f5]"
            : "h-0 opacity-0 translate-y-5 border-0 scale-95 -z-10",
        )}
      >
        <h3 className="font-semibold text-xl text-black dark:text-[#f5f5f5]">Explanation:</h3>
        <p>{getExplanation(data?.explanation)}</p>
      </div>
      {currentIndex + 1 === totalLength && (
        <div className="w-full flex justify-end">
          <div
            className={clsx(
              "flex w-auto  transition-all   fixed  bottom-0 mb-4 justify-center gap-3",
              showExplanation ? "mt-10" : "mt-0",
            )}
          >
            {errorCount !== 0 && getExplanation(data?.explanation) && (
              <button
                onClick={() => setShowExplanation(true)}
                className={`h-10 px-3 text-sm border border-black dark:border-[#f5f5f5] rounded-2xl text-black dark:text-[#f5f5f5]`}
              >
                View Explanation
              </button>
            )}
            <button
              onClick={handleBack}
              className={`h-10 w-fit px-2 border flex items-center justify-center border-black dark:border-[#f5f5f5] rounded-2xl `}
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
      {currentIndex + 1 === totalLength && (
        <div className="hidden">sjdfdjf</div>
      )}
    </div>
  );
}
