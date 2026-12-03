"use client";
import CoursesEditorToHtml from "@/components/CoursesEditorToHtml/CoursesEditorToHtml";
import BASE_API_URL from "@/services/axiosInstance";
import {
  Suspense,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { IoMdFlame } from "react-icons/io";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { ArrowLeft, Lightbulb } from "lucide-react";

import { CourseContext } from "@/components/CoursesEditorToHtml/contextProvider/EditorToHtmlProvider";
import { removeContinueBtnSpacings } from "@/components/CoursesEditorToHtml/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { TryItYourself } from "@/components/CoursesEditorToHtml/content/TryItYourself";
import { CodeRunner } from "@/components/CoursesEditorToHtml/content/CodeRunner";
import useAudio from "@/components/CoursesEditorToHtml/audio/Audios";
import { cn } from "@/lib/utils";
import ContinueBackBtn from "@/components/CoursesEditorToHtml/utils/ContinueBackBtn";
import { useSection } from "@/contexts/SectionProvider";
import toast from "react-hot-toast";
import ChapterLessonDropdown from "@/components/CoursesEditorToHtml/utils/ChapterLessonDropdown";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { useChapterStats } from "@/contexts/ChapterStatsProvider";
import { useCourseLanguage } from "@/app/hooks/useCourseLanguage";

interface ChapterNavItem {
  chapterId: string;
  chapterTitle: string;
}

interface LessonNavItem {
  id: string;
  chapters?: ChapterNavItem[];
}

const TASK_BLOCK_MESSAGES: Record<string, string> = {
  MCQs: "Select an answer to continue.",
  TrueOrFalse: "Choose true or false to continue.",
  fillInTheBlanks: "Choose the correct option to fill the blank.",
  multipleBlanks: "Fill in all blanks to continue.",
  matchTheFollowing: "Match all items correctly to continue.",
  extraCues: "Complete the clue to continue.",
  CodeRunner: "Run your code until the output matches the expected result.",
};

const getContinueBlockMessage = (section?: any): string | undefined => {
  const blocks = section?.blocks ?? [];
  if (!blocks.length) return undefined;
  for (const [type, message] of Object.entries(TASK_BLOCK_MESSAGES)) {
    if (blocks.some((block: any) => block.type === type)) return message;
  }
  return undefined;
};

const getStarterCode = (language: string) => {
  const normalized = (language || "").toLowerCase().trim();
  const message = "Start coding here...";
  if (["python", "ruby", "shell", "bash", "sh", "r", "yaml", "yml", "powershell"].includes(normalized)) return `# ${message}\n`;
  if (["lua", "sql", "haskell"].includes(normalized)) return `-- ${message}\n`;
  if (["html", "xml"].includes(normalized)) return `<!-- ${message} -->\n`;
  if (["css", "scss", "sass", "less"].includes(normalized)) return `/* ${message} */\n`;
  if (["matlab", "octave"].includes(normalized)) return `% ${message}\n`;
  return `// ${message}\n`;
};

const INTERACTIVE_BLOCK_TYPES = [
  "MCQs", "CodeRunner", "fillInTheBlanks", "matchTheFollowing",
  "TrueOrFalse", "multipleBlanks", "draggable", "TryItYourself",
];

const findHintInSection = (section?: any): string | null => {
  if (!section?.blocks) return null;
  for (const block of section.blocks) {
    if (INTERACTIVE_BLOCK_TYPES.includes(block.type) && block.data?.hint) return block.data.hint;
  }
  return null;
};

const findCodeBlock = (blocks?: any[]) => {
  if (!Array.isArray(blocks) || blocks.length === 0) return null;
  return blocks.find((b: any) => b.type === "CodeRunner") || blocks.find((b: any) => b.type === "TryItYourself");
};

export default function Page({ params }: { params: { IDs: string[] } }) {
  return (
    <Suspense>
      <Chapter params={params} />
    </Suspense>
  );
}

function Chapter({ params }: any) {
  const { buttonAudio } = useAudio();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [courseId, lessonId, chapterId] = params.IDs;
  const [visibleContent, setVisibleContent] = useState<any>([]);

  const parentRef = useRef<HTMLElement>(null);
  const [leftWidth, setLeftWidth] = useState(60);
  const [isResizing, setIsResizing] = useState(false);
  const [currentCode, setCurrentCode] = useState<any>(null);
  const [currentCodeType, setCurrentCodeType] = useState<"TryItYourself" | "CodeRunner" | null>(null);
  const codeLanguage = useCourseLanguage(courseId) ?? "lua";
  const [codeBlockCount, setCodeBlockCount] = useState(0);
  const [lessonChapters, setLessonChapters] = useState<ChapterNavItem[]>([]);
  const [lessonNavItems, setLessonNavItems] = useState<LessonNavItem[]>([]);
  const [isChapterNavLoading, setIsChapterNavLoading] = useState(false);
  const [editorFocusTrigger, setEditorFocusTrigger] = useState(0);

  const {
    chapterData,
    setChapterData,
    answerData,
    ansState,
    setAnsState,
    ansOptionsRef,
  } = useContext(CourseContext);

  const { enterPage, leavePage, resetStats } = useChapterStats();

  const {
    currentIndex,
    setCurrentIndex,
    setTotalLength,
    setShowContinue,
    setUnShowContinueIndexes,
    disableContinueIndexes,
    setDisableContinueIndexes,
  } = useSection();

  const continueBlockMessage = useMemo(
    () => getContinueBlockMessage(visibleContent?.[currentIndex]),
    [visibleContent, currentIndex],
  );

  const currentHint = useMemo(
    () => findHintInSection(visibleContent?.[currentIndex]),
    [visibleContent, currentIndex],
  );
  const [showHintDialog, setShowHintDialog] = useState(false);

  const isFinalSection = Boolean(
    visibleContent?.[currentIndex]?.blocks?.some(
      (block: any) => block.type === "congratulationPage",
    ),
  );

  const isChapterNavBlocked =
    Boolean(continueBlockMessage) &&
    (disableContinueIndexes.includes(currentIndex) || ansState === "unselected");

  const pageIndex: number = searchParams?.has("page")
    ? parseInt(searchParams?.get("page")! as any) - 1
    : 0;

  const highestPage = Number(searchParams.get("highestPage"));
  const safeHighestPage = Number.isFinite(highestPage) && highestPage > 0 ? highestPage : 1;
  const progressPage = Math.max(safeHighestPage, pageIndex + 1);
  const totalPages = chapterData?.content?.length ?? 0;
  const streakCount = totalPages ? Math.min(progressPage, totalPages) : progressPage;

  const currentChapterIndex = lessonChapters.findIndex((c) => c.chapterId === chapterId);
  const prevChapter = currentChapterIndex > 0 ? lessonChapters[currentChapterIndex - 1] : null;
  const nextChapter =
    currentChapterIndex >= 0 && currentChapterIndex < lessonChapters.length - 1
      ? lessonChapters[currentChapterIndex + 1]
      : null;
  const currentLessonIndex = lessonNavItems.findIndex((l) => l.id === lessonId);
  const nextLesson =
    currentLessonIndex >= 0
      ? lessonNavItems.slice(currentLessonIndex + 1).find((l) => (l.chapters?.length ?? 0) > 0)
      : null;
  const nextLessonFirstChapter = nextLesson?.chapters?.[0] ?? null;
  const hasNextChapterDestination = Boolean(nextChapter || nextLessonFirstChapter);

  useEffect(() => {
    const section = visibleContent?.[currentIndex];
    if (section && findCodeBlock(section.blocks)) setEditorFocusTrigger((n) => n + 1);
  }, [currentIndex, visibleContent]);

  useEffect(() => {
    if (searchParams.get("nav") !== "hide") router.replace(`${pathname}?nav=hide`);
  }, [searchParams, pathname, router]);

  useEffect(() => {
    let isActive = true;
    const fetchLessonChapters = async () => {
      if (!courseId || !lessonId) return;
      setIsChapterNavLoading(true);
      try {
        const response = await fetch(`${BASE_API_URL}/course/${courseId}/lesson`);
        const data = await response.json();
        const lessons = Array.isArray(data) ? data : data.data || [];
        const currentLesson = lessons.find((l: LessonNavItem) => l.id === lessonId);
        if (isActive) {
          setLessonChapters(currentLesson?.chapters ?? []);
          setLessonNavItems(lessons);
        }
      } catch {
        if (isActive) { setLessonChapters([]); setLessonNavItems([]); }
      } finally {
        if (isActive) setIsChapterNavLoading(false);
      }
    };
    fetchLessonChapters();
    return () => { isActive = false; };
  }, [courseId, lessonId]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      const container = document.getElementById("chapter-container");
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const newWidth = ((e.clientX - rect.left) / rect.width) * 100;
      if (newWidth > 30 && newWidth < 70) setLeftWidth(newWidth);
    };
    const handleMouseUp = () => setIsResizing(false);
    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing]);

  // Fetch chapter data (no auth required)
  useEffect(() => {
    fetch(`${BASE_API_URL}/course/${courseId}/lesson/${lessonId}/chapter/${chapterId}`)
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (!data) return;
        data?.content?.push({
          index: data?.content?.length,
          text: { blocks: [{ id: "course", type: "congratulationPage" }] },
        });
        setChapterData(data);
        setVisibleContent([]);
        setCurrentCode(null);
      });
  }, [courseId, lessonId, chapterId]);

  useEffect(() => {
    setCurrentIndex(0);
    setVisibleContent([]);
    setCurrentCode(null);
    setAnsState("next");
    if (parentRef.current) parentRef.current.scroll({ top: 0, left: 0 });
  }, [courseId, lessonId, chapterId]);

  useEffect(() => {
    removeContinueBtnSpacings(parentRef.current);
    if (parentRef.current) parentRef.current.scroll({ top: 0, left: 0 });
  }, [pageIndex]);

  const focusCodeRunnerIfPresent = () => {
    const hasCodeRunner = visibleContent?.[currentIndex]?.blocks?.some(
      (block: any) => block.type === "CodeRunner",
    );
    if (hasCodeRunner) setEditorFocusTrigger((n) => n + 1);
  };

  const handleNextPage = () => {
    setUnShowContinueIndexes([]);
    setDisableContinueIndexes([]);
    if (pageIndex < chapterData?.content.length - 1 && ansState === "next") {
      const page = pageIndex + 1;
      const updatedHighestPage = Math.max(highestPage, page + 1);
      buttonAudio?.play();
      router.replace(`${pathname}?nav=hide&page=${page + 1}&highestPage=${updatedHighestPage}`);
    }

    if (ansState === "selected") {
      const selAnsIndex = answerData?.options.findIndex(
        (option: string) => option === answerData?.selectedAns,
      );
      if (selAnsIndex !== undefined && ansOptionsRef.current[selAnsIndex]) {
        //@ts-ignore
        ansOptionsRef.current[selAnsIndex].style.opacity = "1";
      }
      if (answerData?.correctAns === answerData?.selectedAns) {
        setAnsState("next");
      } else {
        setAnsState("unselected");
      }
    }
  };

  const handlePrevPage = () => {
    if (pageIndex <= 0) return;
    buttonAudio?.play();
    router.replace(`${pathname}?nav=hide&page=${pageIndex}&highestPage=${highestPage}`);
  };

  const handlePrevChapter = () => {
    if (!prevChapter) return;
    buttonAudio?.play();
    router.push(`/courses/chapter/${courseId}/${lessonId}/${prevChapter.chapterId}?nav=hide`);
  };

  const handleNextChapter = () => {
    if (isChapterNavBlocked) {
      toast.error(continueBlockMessage ?? "Complete the task to continue.");
      focusCodeRunnerIfPresent();
      return;
    }
    if (nextChapter) {
      buttonAudio?.play();
      router.push(`/courses/chapter/${courseId}/${lessonId}/${nextChapter.chapterId}?nav=hide`);
      return;
    }
    if (nextLesson && nextLessonFirstChapter) {
      buttonAudio?.play();
      router.push(`/courses/chapter/${courseId}/${nextLesson.id}/${nextLessonFirstChapter.chapterId}?nav=hide`);
    }
  };

  const extractCodeFromContent = (pageContent: any) => {
    if (!pageContent?.text?.blocks) { setCurrentCode(null); return; }
    const codeBlock = findCodeBlock(pageContent.text.blocks);
    if (codeBlock?.data) {
      setCurrentCode(codeBlock.data);
      setCurrentCodeType(codeBlock.type);
    } else {
      setCurrentCode(null);
      setCurrentCodeType(null);
    }
  };

  useEffect(() => {
    if (chapterData?.content) {
      const pageBlocks = chapterData.content[pageIndex]?.text?.blocks ?? [];
      setCodeBlockCount(pageBlocks.filter((b: any) => b.type === "TryItYourself" || b.type === "CodeRunner").length);

      const sections = splitBlocksByContinueBtn(chapterData.content[pageIndex]);
      setVisibleContent(sections);
      setTotalLength(sections?.length);
      const hp = Number(searchParams.get("highestPage") || "1");
      if (hp > pageIndex + 1) {
        setCurrentIndex(sections.length - 1);
      } else {
        setCurrentIndex(0);
      }
      extractCodeFromContent(chapterData.content[pageIndex]);

      let foundCode: any = null;
      let foundCodeType: "TryItYourself" | "CodeRunner" | null = null;
      for (const section of sections) {
        const block = findCodeBlock(section.blocks);
        if (block?.data) { foundCode = block.data; foundCodeType = block.type; break; }
      }
      if (foundCode) { setCurrentCode(foundCode); setCurrentCodeType(foundCodeType); }
    }
  }, [chapterData, pageIndex]);

  useEffect(() => { setShowContinue(true); }, [pageIndex]);

  useEffect(() => {
    const hp = Number(searchParams.get("highestPage") || "1");
    if (hp > pageIndex + 1) return;
    const page = document.getElementById(`section-${currentIndex}`);
    const scrollContainer = document.getElementById("course-content");
    if (page && scrollContainer) {
      scrollContainer.scrollTo({ top: page.offsetTop - scrollContainer.offsetTop, behavior: "smooth" });
    }
  }, [currentIndex]);

  useEffect(() => { enterPage(pageIndex); return () => leavePage(pageIndex); }, [pageIndex, enterPage, leavePage]);
  useEffect(() => { resetStats(); }, [courseId, lessonId, chapterId, resetStats]);

  const codePanelData = currentCode ?? { defaultCode: getStarterCode(codeLanguage), language: codeLanguage };
  const showCodeRunner = currentCodeType === "CodeRunner" && Boolean(currentCode?.solutionCode);
  const showSecondaryActions = Boolean(currentCode?.showSecondaryActions);

  return (
    <Suspense>
      <section id="chapter-container" className="mx-auto h-screen transition-all w-full duration-150 relative flex flex-col">
        <section className="flex items-center flex-wrap w-full px-4 sm:px-6 py-3 border-b border-gray-200 dark:border-[#454545] flex-shrink-0 bg-white dark:bg-[#1f1f1f] gap-6">
          <div className="flex items-center gap-8 flex-shrink-0">
            <button
              onClick={() => router.replace(`/courses/${courseId}`)}
              className="flex-shrink-0 text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:text-gray-900 transition-colors dark:hover:text-[#f5f5f5]"
            >
              <ArrowLeft size={24} />
            </button>

            <div className="flex items-center gap-2 rounded-full px-3 py-1">
              <IoMdFlame size={20} className="text-orange-500" />
              <span className="text-md font-semibold text-gray-700 dark:text-[rgba(255,255,255,0.7)]">{streakCount}</span>
              <span className="text-md font-medium text-black dark:text-[#f5f5f5]">Streak</span>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="w-72 h-1 flex gap-1 bg-white dark:bg-[#1f1f1f]">
              {chapterData?.content?.map((_: any, i: number) => (
                <Tooltip key={i} delayDuration={100}>
                  <TooltipTrigger
                    className={`${i <= pageIndex ? "bg-[#00B300]" : "bg-[#dcdcdc]"} h-full flex-1 rounded-full cursor-pointer transition-colors hover:opacity-80`}
                    onClick={() => {
                      const _hp = Number(searchParams.get("highestPage"));
                      router.replace(`${pathname}?nav=hide&page=${i + 1}&highestPage=${_hp}`);
                      removeContinueBtnSpacings(parentRef.current);
                    }}
                  />
                  <TooltipContent><p>Page {i + 1}</p></TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6 flex-shrink-0">
            <div className="flex items-center gap-16">
              {currentHint && (
                <span
                  onClick={() => setShowHintDialog(true)}
                  className="text-md font-semibold text-black dark:text-[#f5f5f5] whitespace-nowrap cursor-pointer hover:text-gray-900 transition-colors flex items-center gap-1.5 dark:hover:text-[#f5f5f5]"
                >
                  <Lightbulb size={16} className="text-amber-500" />
                  Need A Hint?
                </span>
              )}
              <ChapterLessonDropdown courseId={courseId} lessonId={lessonId} chapterId={chapterId} />
            </div>

            <div className="flex items-center gap-2 ml-6">
              <button
                type="button"
                aria-label="Previous chapter"
                onClick={handlePrevChapter}
                disabled={isChapterNavLoading || !prevChapter}
                className="h-8 w-8 rounded-full border border-black dark:border-[#f5f5f5] bg-white dark:bg-[#1f1f1f] text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:border-gray-500 transition-colors flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed dark:hover:border-[#454545]"
              >
                <FaArrowLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Next chapter"
                onClick={handleNextChapter}
                disabled={isChapterNavLoading || !hasNextChapterDestination}
                aria-disabled={isChapterNavBlocked}
                className={cn(
                  "h-8 w-8 rounded-full border border-black dark:border-[#f5f5f5] bg-white dark:bg-[#1f1f1f] text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:border-gray-500 transition-colors flex items-center justify-center dark:hover:border-[#454545]",
                  (isChapterNavLoading || !hasNextChapterDestination) && "opacity-40 cursor-not-allowed",
                  isChapterNavBlocked && "opacity-40 cursor-not-allowed",
                )}
              >
                <FaArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        <section className="flex flex-1 overflow-hidden md:flex-row flex-col">
          <div
            style={{ ["--left-width" as any]: `${leftWidth}%` }}
            className="w-full lg:w-[var(--left-width)] h-[65vh] lg:h-auto overflow-y-auto overflow-x-hidden border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-[#454545] flex flex-col"
          >
            <article tabIndex={0} id="course-content" className="hide-scrollbar overflow-y-scroll items-center flex flex-col w-full h-full p-5">
              {visibleContent ? (
                visibleContent?.map((section: any, index: number) => (
                  <div
                    key={index}
                    id={`section-${index}`}
                    className={cn(
                      "w-full mb-[72vh] flex flex-col max-w-[850px] mx-auto",
                      (currentIndex > index || Number(searchParams.get("highestPage")) > pageIndex + 1) && "mb-4",
                    )}
                  >
                    <CoursesEditorToHtml
                      index={index}
                      key={index}
                      content={section}
                      handlePrevPage={handlePrevPage}
                      showInlineCodeBlocks={codeBlockCount > 1}
                    />
                  </div>
                ))
              ) : (
                <div>
                  <Skeleton className="bg-gray-300 w-full h-[400px] mb-10 dark:bg-[#333333]" />
                  <Skeleton className="bg-gray-300 w-full h-[90px] mb-10 dark:bg-[#333333]" />
                </div>
              )}
            </article>

            {!isFinalSection && (
              <div className="flex-shrink-0 mb-4 mr-4 flex justify-end">
                <ContinueBackBtn
                  currentPage={pageIndex + 1}
                  highestPage={highestPage || 1}
                  handlePrevPage={handlePrevPage}
                  handleNextPage={handleNextPage}
                  ansState={ansState}
                  blockedMessage={continueBlockMessage}
                  onBlocked={focusCodeRunnerIfPresent}
                />
              </div>
            )}
          </div>

          <div
            onMouseDown={() => setIsResizing(true)}
            className="hidden lg:block w-1 bg-gray-300 hover:bg-blue-500 cursor-col-resize transition-colors flex-shrink-0 dark:bg-[#333333]"
          />

          <div
            style={{ ["--right-width" as any]: `${100 - leftWidth}%` }}
            className="w-full lg:w-[var(--right-width)] h-full lg:h-auto overflow-auto bg-gray-50 dark:bg-[#1f1f1f] flex flex-col lg:sticky lg:right-0 lg:top-0"
          >
            <div className="pl-2 w-full">
              {showCodeRunner ? (
                <CodeRunner
                  key={`code-${pageIndex}-${codeLanguage}`}
                  data={codePanelData}
                  id={`code-${pageIndex}`}
                  index={currentIndex}
                  focusTrigger={editorFocusTrigger}
                />
              ) : (
                <TryItYourself
                  key={`code-${pageIndex}-${codeLanguage}`}
                  data={codePanelData}
                  id={`code-${pageIndex}`}
                  index={pageIndex}
                  showSecondaryActions={showSecondaryActions}
                />
              )}
            </div>
          </div>
        </section>
      </section>

      <Dialog open={showHintDialog} onOpenChange={setShowHintDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Lightbulb size={20} className="text-amber-500" />
              Hint
            </DialogTitle>
          </DialogHeader>
          <p className="text-gray-700 dark:text-[rgba(255,255,255,0.7)] text-sm leading-relaxed">{currentHint}</p>
        </DialogContent>
      </Dialog>
    </Suspense>
  );
}

function splitBlocksByContinueBtn(data: any) {
  let sections = [];
  let currentSection: any = [];

  data.text.blocks.forEach((block: any) => {
    if (block.type === "ContinueBtn") {
      if (currentSection.length > 0) sections.push({ blocks: currentSection });
      currentSection = [];
    } else {
      currentSection.push(block);
    }
  });

  if (currentSection.length > 0) sections.push({ blocks: currentSection });
  return sections;
}
