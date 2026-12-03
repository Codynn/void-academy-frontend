"use client";

import React, { createContext, useState, useContext, useEffect } from "react";

// Define types for the section context state
interface SectionContextType {
  currentIndex: number;
  totalLength: number;
  setCurrentIndex: React.Dispatch<React.SetStateAction<number>>;
  setTotalLength: React.Dispatch<React.SetStateAction<number>>;
  showContinue: boolean;
  setShowContinue: React.Dispatch<React.SetStateAction<boolean>>;
  unShowContinueIndexes: number[];
  setUnShowContinueIndexes: React.Dispatch<React.SetStateAction<number[]>>;
  disableContinueIndexes: number[];
  setDisableContinueIndexes: React.Dispatch<React.SetStateAction<number[]>>;
}

// Create a context with a default value
const SectionContext = createContext<SectionContextType | undefined>(undefined);

// Create a provider component to wrap the application or parts of it
export const SectionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [totalLength, setTotalLength] = useState<number>(0);
  const [showContinue, setShowContinue] = useState<boolean>(true);
  const [unShowContinueIndexes, setUnShowContinueIndexes] = useState<number[]>([]);
  const [disableContinueIndexes, setDisableContinueIndexes] = useState<number[]>([]);

  useEffect(() => {
    console.log("currentIndex", currentIndex);
    console.log("totalLength", totalLength);
    console.log("showContinue", showContinue);
  }, [currentIndex, totalLength, showContinue]);

  useEffect(() => {
    console.log("unShowContinueIndexes", unShowContinueIndexes);
  }, [unShowContinueIndexes]);

  return (
    <SectionContext.Provider
      value={{
        currentIndex,
        totalLength,
        setCurrentIndex,
        setTotalLength,
        showContinue,
        setShowContinue,
        unShowContinueIndexes,
        setUnShowContinueIndexes,
        disableContinueIndexes,
        setDisableContinueIndexes,
      }}
    >
      {children}
    </SectionContext.Provider>
  );
};

// Custom hook to use the section context
export const useSection = (): SectionContextType => {
  const context = useContext(SectionContext);
  if (!context) {
    throw new Error("useSection must be used within a SectionProvider");
  }
  return context;
};
