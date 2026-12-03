"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

type BlockType =
  | "MCQs"
  | "CodeRunner"
  | "fillInTheBlanks"
  | "matchTheFollowing"
  | "TrueOrFalse"
  | "multipleBlanks"
  | "draggable";

interface ChapterStats {
  totalInteractions: number;
  correctFirstTry: number;
  errors: Record<BlockType, number>;
  pageEnterTimes: Record<number, number>;
  pageDurations: Record<number, number>;
  xpEarned: number;
}

interface ChapterStatsContextType {
  stats: ChapterStats;
  recordAttempt: (blockType: BlockType, correct: boolean) => void;
  addXp: (xp: number) => void;
  enterPage: (pageIndex: number) => void;
  leavePage: (pageIndex: number) => void;
  resetStats: () => void;
}

const defaultStats: ChapterStats = {
  totalInteractions: 0,
  correctFirstTry: 0,
  xpEarned: 0,
  errors: {} as Record<BlockType, number>,
  pageEnterTimes: {},
  pageDurations: {},
};

const ChapterStatsContext = createContext<ChapterStatsContextType>({
  stats: defaultStats,
  recordAttempt: () => {},
  addXp: () => {},
  enterPage: () => {},
  leavePage: () => {},
  resetStats: () => {},
});

export function ChapterStatsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [stats, setStats] = useState<ChapterStats>({
    ...defaultStats,
    errors: {} as Record<BlockType, number>,
    pageEnterTimes: {},
    pageDurations: {},
  });
  const attemptedRef = useRef<Set<string>>(new Set());

  const recordAttempt = useCallback(
    (blockType: BlockType, correct: boolean) => {
      const key = `${blockType}-${Date.now()}`;
      setStats((prev) => {
        const isFirstAttempt = !attemptedRef.current.has(blockType + "-active");
        if (isFirstAttempt) {
          attemptedRef.current.add(blockType + "-active");
        }

        return {
          ...prev,
          totalInteractions: prev.totalInteractions + (isFirstAttempt ? 1 : 0),
          correctFirstTry:
            prev.correctFirstTry + (isFirstAttempt && correct ? 1 : 0),
          errors: {
            ...prev.errors,
            [blockType]: (prev.errors[blockType] || 0) + (correct ? 0 : 1),
          },
        };
      });
    },
    [],
  );

  const addXp = useCallback((xp: number) => {
    if (xp <= 0) return;
    setStats((prev) => ({ ...prev, xpEarned: prev.xpEarned + xp }));
  }, []);

  const enterPage = useCallback((pageIndex: number) => {
    setStats((prev) => ({
      ...prev,
      pageEnterTimes: { ...prev.pageEnterTimes, [pageIndex]: Date.now() },
    }));
  }, []);

  const leavePage = useCallback((pageIndex: number) => {
    setStats((prev) => {
      const enterTime = prev.pageEnterTimes[pageIndex];
      if (!enterTime) return prev;
      const duration = (Date.now() - enterTime) / 1000;
      return {
        ...prev,
        pageDurations: {
          ...prev.pageDurations,
          [pageIndex]: (prev.pageDurations[pageIndex] || 0) + duration,
        },
      };
    });
  }, []);

  const resetStats = useCallback(() => {
    attemptedRef.current.clear();
    setStats({
      ...defaultStats,
      errors: {} as Record<BlockType, number>,
      pageEnterTimes: {},
      pageDurations: {},
    });
  }, []);

  return (
    <ChapterStatsContext.Provider
      value={{ stats, recordAttempt, addXp, enterPage, leavePage, resetStats }}
    >
      {children}
    </ChapterStatsContext.Provider>
  );
}

export const useChapterStats = () => useContext(ChapterStatsContext);
