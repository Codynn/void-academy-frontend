import { Button } from "@/components/ui/button";
import { poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import React, { useState, useEffect, useRef } from "react";
import { useSection } from "@/contexts/SectionProvider";
import CourseBtn from "../utils/CourseBtn";
import { clsx } from "clsx";
import { ChevronLeft } from "lucide-react";
import { removeContinueBtnSpacings, useManageInitialAnsState, useRemoveNextAndPrevBtns } from "../utils";
import { useParams } from "next/navigation";
import { useRegisterProgress } from "@/services/Rquery/CourseQuery";
import { useChapterStats } from "@/contexts/ChapterStatsProvider";
import XPShow from "../utils/XPShow";
import { usePathname, useSearchParams } from "next/navigation";
import useAudio from "../audio/Audios";
import { useRouter } from "next/navigation";

export const MultipleBlanks = ({
  data,
  index,
}: {
  data: any;
  index: number;
}) => {
  const { currentIndex, setCurrentIndex, totalLength, setShowContinue } = useSection();
  const { buttonAudio, errorAudio } = useAudio();
  const { recordAttempt, addXp } = useChapterStats();
  const { mutate: registerProgress } = useRegisterProgress();
  const { IDs } = useParams();
  const [courseId, lessonId, chapterId] = (IDs as string[]) || [];
  const [gainedXp, setGainedXp] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  useManageInitialAnsState({ initialState: "selected" });
  useRemoveNextAndPrevBtns({ finalPgRef: rootRef });
  useEffect(() => {
    setShowContinue(false);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const nextBtnRef = useRef<HTMLDivElement>(null);

  const pageIndex: number = searchParams?.has("page")
    ? // @ts-ignore
      parseInt(searchParams?.get("page") - 1)
    : 0;

  const text: string = data?.text ?? "";
  const blanks: string[] = (data?.multiOptions?.blanks ?? []).map((b: string) => String(b ?? "").trim());
  const incorrectOptions: string[] = (data?.multiOptions?.incorrectOptions ?? [])
    .map((o: string) => String(o ?? "").trim())
    .filter(Boolean);

  // Same tokenizing as the admin editor: a space-separated word wrapped in _..._ is a blank.
  const tokens = React.useMemo(() => text.split(/(\s+)/), [text]);
  const isBlank = (t: string) => t.length > 1 && t.startsWith("_") && t.endsWith("_");

  const allOptions = React.useMemo(() => [...blanks, ...incorrectOptions], [text]); // eslint-disable-line react-hooks/exhaustive-deps
  // Shuffle after mount (avoids SSR/client mismatch).
  const [order, setOrder] = useState<number[]>(() => allOptions.map((_, i) => i));
  useEffect(() => {
    const o = allOptions.map((_, i) => i);
    for (let i = o.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [o[i], o[j]] = [o[j], o[i]];
    }
    setOrder(o);
  }, [allOptions]);

  // filled[blankIndex] = option index or null
  const [filled, setFilled] = useState<(number | null)[]>(() => new Array(blanks.length).fill(null));
  const [checked, setChecked] = useState(false);
  const [validationResults, setValidationResults] = useState<(boolean | null)[]>(() => new Array(blanks.length).fill(null));
  const [flying, setFlying] = useState<number | null>(null); // blank index being animated into
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const blankRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const inputs = filled.map((f) => (f === null ? "" : allOptions[f]));
  const allFilled = filled.every((f) => f !== null);

  const fly = (from: HTMLElement | null, to: HTMLElement | null, label: string, done: () => void) => {
    if (!from || !to || typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done();
      return;
    }
    const a = from.getBoundingClientRect();
    const b = to.getBoundingClientRect();
    const ghost = from.cloneNode(true) as HTMLElement;
    ghost.textContent = label;
    Object.assign(ghost.style, {
      position: "fixed", left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`,
      margin: "0", zIndex: "1000", pointerEvents: "none",
    });
    document.body.appendChild(ghost);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const anim = ghost.animate(
      [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${dx}px,${dy}px) scale(1)` }],
      { duration: 350, easing: "cubic-bezier(.2,.8,.2,1)" }
    );
    anim.onfinish = () => {
      ghost.remove();
      done();
    };
  };

  const resetCheck = () => {
    if (!checked) return;
    setChecked(false);
    setValidationResults((r) => r.map((v) => (v === true ? true : null)));
  };

  const handleOptionClick = (optIdx: number) => {
    if (flying !== null || filled.includes(optIdx)) return;
    const slot = filled.findIndex((f) => f === null);
    if (slot === -1) return;
    resetCheck();
    buttonAudio?.play?.();
    const next = [...filled];
    next[slot] = optIdx;
    setFilled(next);
    setFlying(slot);
    fly(optionRefs.current[optIdx], blankRefs.current[slot], allOptions[optIdx], () => setFlying(null));
  };

  // Clicking a filled blank sends its option back (correct ones stay locked after a check).
  const handleBlankClick = (slot: number) => {
    const optIdx = filled[slot];
    if (optIdx === null || flying !== null || validationResults[slot] === true) return;
    resetCheck();
    const next = [...filled];
    next[slot] = null;
    setFilled(next);
    fly(blankRefs.current[slot], optionRefs.current[optIdx], allOptions[optIdx], () => {});
  };

  const handleCheck = () => {
    if (!allFilled) return;
    const res = inputs.map((v, i) => v === blanks[i]);
    const ok = res.every(Boolean);
    setChecked(true);
    setValidationResults(res);
    recordAttempt("multipleBlanks" as any, ok);
    if (!ok) {
      errorAudio?.play?.();
      return;
    }
    buttonAudio?.play?.();
    registerProgress(
      { pageIndex, courseId, lessonId, chapterId, increaseXP: true },
      {
        onSuccess: (d: any) => {
          setGainedXp(d?.data?.xpGained || 0);
          addXp(d?.data?.xpGained || 0);
        },
      }
    );
  };

  // Try again: send wrong answers back, keep correct ones locked.
  const handleTryAgain = () => {
    setFilled((f) => f.map((v, i) => (validationResults[i] === true ? v : null)));
    setValidationResults((r) => r.map((v) => (v === true ? true : null)));
    setChecked(false);
  };

  const handleNextPage = () => {
    const page = pageIndex + 1;
    buttonAudio?.play?.();
    const highest = Math.max(Number(searchParams.get("highestPage")), page + 1);
    router.replace(`${pathname}?nav=hide&page=${page + 1}&highestPage=${highest}`);
    rootRef.current?.parentElement && removeContinueBtnSpacings(rootRef.current.parentElement);
  };


  const allCorrect = blanks.length > 0 && validationResults.every((res) => res === true);

  const handlePrevPage = () => {
    if (pageIndex > 0) {
      buttonAudio?.play();
      const page = pageIndex + 1;
      const highestPage = Number(searchParams.get("highestPage"));
      router.replace(
        `${pathname}?nav=hide&page=${page - 1}&highestPage=${highestPage}`
      );
      nextBtnRef.current?.parentElement &&
        removeContinueBtnSpacings(nextBtnRef.current?.parentElement);
    }
  };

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
    <div
      ref={rootRef}
      className={cn("flex flex-col justify-center items-center min-h-[60vh]")}
    >
      <div className="w-full max-w-[760px]">
        <p className="bg-white dark:bg-[#1f1f1f] rounded-[16px] px-5 py-6 text-lg font-normal text-left leading-[2.6rem] text-black dark:text-[#f5f5f5] shadow-[0_0_0_1px_rgba(0,0,0,0.06)] dark:shadow-[0_0_0_1px_#454545]">
          {(() => {
            let bi = -1;
            return tokens.map((t: string, i: number) => {
              if (!isBlank(t)) return <React.Fragment key={i}>{t}</React.Fragment>;
              bi += 1;
              const slot = bi;
              const val = inputs[slot];
              const res = validationResults[slot];
              return (
                <span
                  key={i}
                  ref={(el) => {
                    blankRefs.current[slot] = el;
                  }}
                  onClick={() => handleBlankClick(slot)}
                  className={cn(
                    "relative inline-flex items-center justify-center align-middle min-w-[84px] h-8 px-3 mx-1 rounded-[4px] text-base transition-colors",
                    val ? "cursor-pointer" : "",
                    res === true
                      ? "bg-green-500 text-white cursor-default"
                      : checked && res === false
                        ? "bg-red-500 text-white"
                        : "bg-[#efefef] text-black dark:bg-[#333333] dark:text-[#f5f5f5]"
                  )}
                >
                  {!val && !checked && filled.findIndex((f) => f === null) === slot && (
                    <span className="absolute left-1.5 top-1/2 -translate-y-1/2 h-4 w-px bg-[#5b4cff] animate-pulse" />
                  )}
                  <span className={cn(flying === slot && "opacity-0")}>{val || "\u00a0"}</span>
                </span>
              );
            });
          })()}
        </p>

        <div className="flex items-center justify-center mt-10 flex-wrap gap-x-4 gap-y-4 max-w-[340px] sm:max-w-[520px] mx-auto">
          {order.map((optIdx) => {
            const used = filled.includes(optIdx);
            return (
              <button
                key={optIdx}
                type="button"
                ref={(el) => {
                  optionRefs.current[optIdx] = el;
                }}
                onClick={() => handleOptionClick(optIdx)}
                disabled={used}
                className={cn(
                  "min-w-[100px] h-10 px-4 rounded-[8px] text-base transition-colors",
                  used
                    ? "invisible"
                    : "bg-[#f2f2f2] text-black hover:bg-[#e4e4e4] cursor-pointer dark:bg-[#333333] dark:text-[#f5f5f5] dark:hover:bg-[#454545]"
                )}
              >
                {allOptions[optIdx]}
              </button>
            );
          })}
        </div>
        {allCorrect && (
          <p className="mt-6 text-center">
            <span className="text-[#05BE01] font-semibold">Correct!</span> All blanks are right. Well done
          </p>
        )}
        {checked && !allCorrect && (
          <p className="text-center mt-6 text-red-500">Some blanks are wrong. Press Try Again.</p>
        )}
      </div>

      <div className="flex justify-center items-center mt-5"></div>

      {gainedXp ? <XPShow gainedXp={gainedXp} /> : null}
      {currentIndex + 1 === totalLength && (
        <div className="flex justify-end">
          <div className="flex w-auto mt-5 justify-center gap-3 fixed bottom-0 mb-4">
            <button
              onClick={handleBack}
              className="h-10 w-fit px-2 border flex items-center justify-center border-black dark:border-[#f5f5f5] rounded-2xl"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={allCorrect ? handleNextPage : checked ? handleTryAgain : handleCheck}
              className={cn(
                "flex items-center sm:text-base gap-2 transition-all bg-black dark:bg-[#454545] px-7 justify-center py-2 min-w-[120px] rounded-xl text-white",
                !checked && !allFilled && "opacity-60 cursor-default"
              )}
            >
              {allCorrect ? "Next" : checked ? "Try Again" : "Check"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
