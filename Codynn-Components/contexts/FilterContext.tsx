"use client";

import React, { createContext, useState } from "react";

// Define the shape of the filters
export type Filters = {
  category: string[];
  level: { min: number; max: number };
  price: "free" | "paid" | "all";
  certification: "all" | "certified" | "not-certified";
  completionTime: { min: number; max: number };
  query: string;
};

// Create a context for the filters
export const FiltersContext = createContext<{
  filters: Filters;
  handleCategoryChange: (value: string) => void;
  handleCompletionTimeChange: (
    key: keyof Filters["completionTime"],
    value: number,
  ) => void;
  handleLevelChange: (key: keyof Filters["level"], value: number) => void;
  handlePriceChange: (value: "free" | "paid" | "all") => void;
  handleCertificationChange: (
    value: "all" | "certified" | "not-certified",
  ) => void;
  isFiltersApplied: () => boolean;
  reset: () => void;
  handleQuery: (value: string) => void;
}>({
  filters: {
    category: [],
    level: { min: 1, max: 9 },
    price: "all",
    certification: "all",
    completionTime: { min: 1, max: 30 },
    query: "",
  },
  handleCategoryChange: () => {},
  handleCompletionTimeChange: () => {},
  handleLevelChange: () => {},
  handlePriceChange: () => {},
  handleCertificationChange: () => {},
  reset: () => {},
  isFiltersApplied: () => false,
  handleQuery: () => {},
});

// Provider component
export const FiltersProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [filters, setFilters] = useState<Filters>({
    category: [],
    query: "",
    level: { min: 1, max: 9 },
    price: "all",
    certification: "all",
    completionTime: { min: 1, max: 30 },
  });

  const handleLevelChange = (key: keyof Filters["level"], value: number) => {
    setFilters({ ...filters, level: { ...filters.level, [key]: value } });
  };

  const reset = () => {
    setFilters({
      category: [],
      query: "",
      level: { min: 1, max: 9 },
      price: "all",
      certification: "all",
      completionTime: { min: 1, max: 30 },
    });
  };

  const handleCompletionTimeChange = (
    key: keyof Filters["completionTime"],
    value: number,
  ) => {
    setFilters({
      ...filters,
      completionTime: { ...filters.completionTime, [key]: value },
    });
  };

  const handleCategoryChange = (value: string) => {
    if (filters.category.includes(value)) {
      setFilters({
        ...filters,
        category: filters.category.filter((category) => category !== value),
      });
    } else {
      setFilters({ ...filters, category: [...filters.category, value] });
    }
  };

  const handlePriceChange = (value: "free" | "paid" | "all") => {
    setFilters({ ...filters, price: value });
  };

  const handleCertificationChange = (
    value: "all" | "certified" | "not-certified",
  ) => {
    setFilters({ ...filters, certification: value });
  };

  const handleQuery = (value: string) => {
    setFilters({ ...filters, query: value });
  };

  const isFiltersApplied = (): boolean => {
    return (
      filters.category.length > 0 ||
      filters.level.min !== 1 ||
      filters.level.max !== 9 ||
      filters.price !== "all" ||
      filters.certification !== "all" ||
      filters.completionTime.min !== 1 ||
      filters.completionTime.max !== 30 ||
      filters.query !== ""
    );
  };

  return (
    <FiltersContext.Provider
      value={{
        filters,
        handleCategoryChange,
        handleCompletionTimeChange,
        handleLevelChange,
        handlePriceChange,
        handleCertificationChange,
        isFiltersApplied,
        reset,
        handleQuery,
      }}
    >
      {children}
    </FiltersContext.Provider>
  );
};
