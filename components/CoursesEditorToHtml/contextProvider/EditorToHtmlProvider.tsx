"use client";
import React, { createContext, useReducer, useRef, useState } from "react";

export const CourseContext = createContext<any>(null);

export default function CoursesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [page, setPage] = useState<any>(0);
  const [sideBarStatus, setSideBarStatus] = useState<any>(false);
  const [chapterData, setChapterData] = useState<ChapterData>();
  const [ansState, setAnsState] = useState<AnsState>("next");
  const [answerData, setAnswerData] = useState<AnsState>("next");
  const ansOptionsRef = useRef<HTMLDivElement[] | null[]>([null]);

  const initialState = {
    page: 1,
    sideBarStatus: false,
  };

  return (
    <CourseContext.Provider
      value={{
        page,
        setPage,
        ansOptionsRef,
        sideBarStatus,
        setSideBarStatus,
        chapterData,
        setChapterData,
        ansState,
        setAnsState,
        answerData,
        setAnswerData,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}
