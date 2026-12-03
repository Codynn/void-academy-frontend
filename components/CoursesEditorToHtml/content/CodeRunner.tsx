import { useEffect, useRef, useState } from "react";
import { normal_poppins, thin_poppins } from "@/lib/fonts";
import axios from "axios";
import toast from "react-hot-toast";
import { useSection } from "@/contexts/SectionProvider";
import { Lightbulb, Play, MonitorPlay } from "lucide-react";
import { CoinIcon } from "@/components/shared/CodynnCoinIcon";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import useAudio from "../audio/Audios";
import { useRegisterProgress } from "@/services/Rquery/CourseQuery";
import CodeEditor from "@/components/shared/CodeEditor";
import { useChapterStats } from "@/contexts/ChapterStatsProvider";

const URL = `https://compiler.codynn.com/api/run`;

export function CodeRunner({ data, id, index, focusTrigger = 0 }: any) {
  const [code, setCode] = useState<string>();
  const [expectedOutput, setExpectedOutput] = useState<string>();

  const [output, setOutput] = useState<string>();
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [disableContinue, setDisableContinue] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [outputTab, setOutputTab] = useState<"yours" | "expected">("yours");
  const [showMismatch, setShowMismatch] = useState(false);
  const [showAnswerDialog, setShowAnswerDialog] = useState(false);
  const [showMismatchDialog, setShowMismatchDialog] = useState(false);

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { mutate: registerProgress } = useRegisterProgress();
  const { IDs } = useParams();
  const [courseId, lessonId, chapterId] = IDs as string[];

  const {
    currentIndex,
    totalLength,
    setCurrentIndex,
    setShowContinue,
    setDisableContinueIndexes,
  } = useSection();

  const { recordAttempt } = useChapterStats();
  const highestPage = Number(searchParams.get("highestPage")) || 1;
  const currentPage = Number(searchParams.get("page")) || 1;

  const pageIndex: number = searchParams?.has("page")
    ? // @ts-ignore
      parseInt(searchParams?.get("page") - 1)
    : 0;

  const normalizeOutput = (value?: string) =>
    (value ?? "").replaceAll("\r", "").trimEnd();

  useEffect(() => {
    let isMounted = true;

    const runSolution = async () => {
      if (!data?.solutionCode || !data?.language) return;
      setIsLoading(true);
      try {
        const res = await fetch(URL, {
          method: "POST",
          body: JSON.stringify({
            code: data.solutionCode,
            language: data.language,
            timeout: 40,
          }),
          headers: { "Content-Type": "application/json" },
        });
        const payload = await res.json();
        const expected = normalizeOutput(payload?.output);

        if (isMounted) {
          setExpectedOutput(expected);
          setDisableContinue(true);
        }
      } catch (error) {
        console.error("Failed to load expected output", error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    runSolution();

    return () => {
      isMounted = false;
    };
  }, [data?.solutionCode, data?.language]);

  useEffect(
    () => data?.defaultCode && setCode(data?.defaultCode),
    [data?.defaultCode],
  );

  useEffect(() => {
    if (typeof index !== "number") return;

    if (currentPage < highestPage) {
      setIsCorrect(true);
      setDisableContinueIndexes((prev) =>
        prev.filter((item) => item !== index),
      );
      return;
    }

    if (!isCorrect) {
      setDisableContinueIndexes((prev) =>
        prev.includes(index) ? prev : [...prev, index],
      );
    }

    return () => {
      setDisableContinueIndexes((prev) =>
        prev.filter((item) => item !== index),
      );
    };
  }, [currentPage, highestPage, index, isCorrect, setDisableContinueIndexes]);

  const handleEditorChange = (val: string) => {
    setCode(val);
    if (isCorrect) {
      setIsCorrect(false);
    }
  };

  const handleSubmit = async () => {
    if (!expectedOutput) {
      toast.error("Expected output is still loading. Try again in a moment.");
      return;
    }
    setIsLoading(true);
    const res = await axios.post(URL, {
      code: code,
      language: data.language,
      timeout: 40,
    });
    setIsLoading(false);
    const normalizedOutput = normalizeOutput(res.data.output);
    setOutput(normalizedOutput);
    if (normalizedOutput === expectedOutput) {
      toast.success("Output matches the expected result.");
      setDisableContinue(false);
      setIsCorrect(true);
      setShowMismatch(false);
      recordAttempt("CodeRunner", true);
    } else {
      setShowMismatch(true);
      setShowMismatchDialog(true);
      setShowSolution(true);
      setIsCorrect(false);
      setOutputTab("yours");
      recordAttempt("CodeRunner", false);
    }
  };

  const handleRun = async () => {
    setIsLoading(true);
    const res = await axios.post(URL, {
      code: code,
      language: data.language,
      timeout: 40,
    });
    setIsLoading(false);
    const normalizedOutput = normalizeOutput(res.data.output);
    setOutput(normalizedOutput);
  };

  const handleNextPage = () => {
    if (currentIndex <= totalLength - 1) {
      const page = currentPage + 1;

      const updatedHighestPage = Math.max(highestPage, page + 1);

      if (currentIndex <= totalLength - 1) {
        buttonAudio?.play();

        router.replace(
          `${pathname}?nav=hide&page=${page}&highestPage=${updatedHighestPage}`,
        );
        registerProgress({
          pageIndex: pageIndex,
          courseId,
          lessonId,
          chapterId,
        });
      }
    }
  };

  const handlePrevPage = () => {
    if (currentIndex > 0) {
      buttonAudio?.play();
      const page = currentIndex + 1;
      const highestPage = Number(searchParams.get("highestPage"));
      router.replace(
        `${pathname}?nav=hide&page=${page - 1}&highestPage=${highestPage}`,
      );
    }
  };

  const { buttonAudio } = useAudio();
  const isNext = currentIndex + 1 === totalLength;

  const handleContinue = () => {
    if (!(currentPage < highestPage) && disableContinue) {
      toast.error(
        "Run your code until the output matches the expected result.",
      );
      return;
    }

    if (isNext) {
      handleNextPage();
      return;
    }
    if (currentIndex < totalLength) {
      setCurrentIndex((prev) => prev + 1);
    }
    buttonAudio?.play();
  };

  const handleBack = () => {
    if (currentIndex === 0 || highestPage > currentIndex + 1) {
      handlePrevPage();
      return;
    }
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
    buttonAudio?.play();
  };

  const handleViewSolution = () => {
    setShowAnswerDialog(true);
  };

  const handleRevealAnswer = (method: "coins" | "ad") => {
    if (method === "coins") {
      // TODO: deduct coins via API when endpoint is ready
    }
    setCode(data?.solutionCode);
    setShowAnswerDialog(false);
    setShowSolution(false);
  };

  return (
    <>
      <div className="w-full h-full my-8 mt-0 flex flex-col gap-4">
        <div className="w-full border border-black/50 overflow-hidden h-full flex flex-col bg-white dark:bg-[#1f1f1f] dark:border-[#454545]">
          <div className="h-[45vh] min-h-full max-h-[640px]">
            <CodeEditor
              code={code ?? ""}
              onChange={handleEditorChange}
              languageType={data?.language}
              theme="light"
              fontSize={15}
              placeholder="write your code here"
              className="h-full w-full"
            />
          </div>
        </div>
        <div className="w-full flex gap-3 items-center flex-shrink-0">
          <button
            onClick={() => handleSubmit()}
            className={`rounded-md px-2 w-fit text-[12px] bg-black dark:bg-[#454545] text-white py-1 transition-all duration-300 border border-black dark:border-[#f5f5f5] hover:bg-gray-800 dark:hover:bg-[#525252] flex items-center gap-2 ${normal_poppins.className}`}
          >
            <Play size={12} /> Submit
          </button>
          <button
            onClick={() => handleRun()}
            className={`rounded-sm px-2 w-fit text-[12px] border border-black dark:border-[#f5f5f5] text-black dark:text-[#f5f5f5] py-1 transition-all duration-300 hover:bg-gray-100 dark:hover:bg-white/5 flex items-center gap-2 ${normal_poppins.className}`}
          >
            <Play size={12} /> Run
          </button>
          {showSolution && (
            <button
              onClick={handleViewSolution}
              className={`rounded-sm px-2 w-fit text-[12px] border border-black dark:border-[#f5f5f5] text-black dark:text-[#f5f5f5] py-1 transition-all duration-300 hover:bg-gray-100 dark:hover:bg-white/5 flex items-center gap-2 ${normal_poppins.className}`}
            >
              <Lightbulb size={12} />
              Answer
            </button>
          )}
        </div>

        <div className="w-full border border-black dark:border-[#f5f5f5] overflow-hidden rounded-lg flex flex-col bg-white dark:bg-[#1f1f1f]">
          <div
            className={`w-full flex h-11 items-center px-2 py-2 border-b border-black dark:border-[#f5f5f5] flex-shrink-0 gap-2 ${normal_poppins.className}`}
          >
            <button
              onClick={() => setOutputTab("yours")}
              className={`tracking-tight px-5 py-1.5 rounded-md text-[12px] transition-colors ${thin_poppins.className} ${
                outputTab === "yours"
                  ? "bg-black dark:bg-[#454545] text-white"
                  : "bg-[#f5f5f5] text-black dark:text-[#f5f5f5] hover:bg-gray-200"
              }`}
            >
              Your Output
            </button>
            {showMismatch && (
              <button
                onClick={() => setOutputTab("expected")}
                className={`tracking-tight px-5 py-1.5 rounded-md text-[12px] transition-colors ${thin_poppins.className} ${
                  outputTab === "expected"
                    ? "bg-black dark:bg-[#454545] text-white"
                    : "bg-[#f5f5f5] text-black dark:text-[#f5f5f5] hover:bg-gray-200"
                }`}
              >
                Expected Output
              </button>
            )}
          </div>
          <div className="h-[22vh] min-h-[160px] max-h-[320px] overflow-auto bg-white dark:bg-[#1f1f1f] p-4">
            <pre className="text-black dark:text-[#f5f5f5] text-sm font-mono whitespace-pre-wrap break-words">
              {isLoading
                ? "Compiling ..."
                : outputTab === "expected"
                  ? expectedOutput
                  : output}
            </pre>
          </div>
        </div>
      </div>

      <Dialog open={showMismatchDialog} onOpenChange={setShowMismatchDialog}>
        <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden rounded-3xl border border-[#3F3F3F] gap-0 dark:border-[#f5f5f5]">
          <div className="bg-[#cd3232] px-6 py-5">
            <DialogHeader>
              <DialogTitle className="text-white text-xl font-poppins font-semibold">
                Not quite right
              </DialogTitle>
            </DialogHeader>
            <p className="text-white/80 text-sm font-poppins mt-1">
              Your output doesn&apos;t match what&apos;s expected
            </p>
          </div>
          <div className="px-6 py-5 flex flex-col gap-4">
            <p className="text-[#3F3F3F] text-sm font-poppins leading-relaxed dark:text-[rgba(255,255,255,0.8)]">
              Compare your result with the <span className="font-semibold">Expected Output</span> tab and adjust your code.
            </p>
            <button
              onClick={() => setShowMismatchDialog(false)}
              className="w-full rounded-2xl bg-black dark:bg-[#454545] px-4 py-3 text-sm font-poppins font-medium text-white hover:bg-black/90 transition-colors duration-200"
            >
              Back to editor
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showAnswerDialog} onOpenChange={setShowAnswerDialog}>
        <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden rounded-3xl border border-[#3F3F3F] gap-0 dark:border-[#f5f5f5]">
          <div className="px-6 pt-6 pb-4">
            <DialogHeader>
              <DialogTitle className="text-xl font-poppins font-semibold text-black dark:text-[#f5f5f5]">
                Reveal the answer
              </DialogTitle>
            </DialogHeader>
            <p className="text-[#3F3F3F] text-sm font-poppins mt-1 dark:text-[rgba(255,255,255,0.8)]">
              Pick one to see the solution
            </p>
          </div>
          <div className="px-6 pb-6 grid grid-cols-2 gap-3">
            <button
              onClick={() => handleRevealAnswer("ad")}
              className="flex flex-col items-center gap-2 px-4 py-4 rounded-2xl border border-[#3F3F3F] hover:bg-[#f5f5f5] transition-colors duration-200 cursor-pointer dark:border-[#f5f5f5] dark:hover:bg-[#1f1f1f]"
            >
              <MonitorPlay size={24} className="text-[#3F3F3F] dark:text-[rgba(255,255,255,0.8)]" />
              <div className="text-sm font-poppins font-medium text-black dark:text-[#f5f5f5]">Watch ad</div>
              <div className="text-xs font-poppins text-[#3F3F3F] dark:text-[rgba(255,255,255,0.8)]">Free</div>
            </button>
            <button
              onClick={() => handleRevealAnswer("coins")}
              className="flex flex-col items-center gap-2 px-4 py-4 rounded-2xl border border-[#3F3F3F] hover:bg-[#f5f5f5] transition-colors duration-200 cursor-pointer dark:border-[#f5f5f5] dark:hover:bg-[#1f1f1f]"
            >
              <CoinIcon size={24} />
              <div className="text-sm font-poppins font-medium text-black dark:text-[#f5f5f5]">Use 10 coins</div>
              <div className="text-xs font-poppins text-[#3F3F3F] dark:text-[rgba(255,255,255,0.8)]">From balance</div>
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
