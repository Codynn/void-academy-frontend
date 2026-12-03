import { FiltersContext } from "../contexts/FilterContext";
import { useContext } from "react";

export const useFilters = () => {
  // return useContext(FiltersContext)

  const {
    filters,
    reset,
    handleCategoryChange,
    handleCompletionTimeChange,
    handleLevelChange,
    handlePriceChange,
    handleCertificationChange,
    isFiltersApplied,
    handleQuery,
  } = useContext(FiltersContext);

  return {
    filters,
    reset,
    handleCategoryChange,
    handleCompletionTimeChange,
    handleLevelChange,
    handlePriceChange,
    handleCertificationChange,
    isFiltersApplied,
    handleQuery,
  };
};
