"use client";

import { useUserContext } from "@/contexts/UserDataProvider";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import clsx from "clsx";
import { useGetCourseCategories } from "@/services/Rquery/CourseQuery";
import { useGetAllLanguages } from "@/services/Rquery/LanguageQuery";

import {
  SlidersHorizontal,
  Compass,
  LibraryBig,
  ChevronRight,
  ChevronLeft,
  Check,
  ChevronDown,
  X,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { poppins } from "@/lib/fonts";
import LoginPopup from "@/components/auth/LoginPopup";
import MobileFilterSheet, { FilterDraft } from "./MobileFilterSheet";

const FILTER_KEYS = ["search", "category", "difficulty", "price"];

export default function CourseMenuBarDesktop() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathName = usePathname();

  const { data: CategoryData } = useGetCourseCategories();
  const categories = CategoryData?.data || [];
  const { data: languageData } = useGetAllLanguages();
  const languages = languageData?.languages || [];

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const [searchValue, setSearchValue] = useState(
    searchParams.get("search") ?? "",
  );

  // Keep the input in sync when the URL changes (e.g. back/forward navigation).
  useEffect(() => {
    setSearchValue(searchParams.get("search") ?? "");
  }, [searchParams]);

  const currentLanguage = searchParams.get("language");
  const currentDifficulty = searchParams.get("difficulty");
  const currentPrice = searchParams.get("price") || "all";
  const categoryParam = decodeURIComponent(searchParams.get("category") ?? "");
  const categoryArray = categoryParam
    ? categoryParam.split(",").filter(Boolean)
    : [];

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null || value === "") params.delete(key);
    else params.set(key, value);
    if (FILTER_KEYS.includes(key)) params.delete("view");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handleCategoryToggle = (categoryName: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const currentCats = params.get("category")
      ? decodeURIComponent(params.get("category")!)
      : "";

    let newCategories: string[] = [];
    const currentList = currentCats
      ? currentCats.split(",").filter(Boolean)
      : [];

    if (currentList.includes(categoryName)) {
      newCategories = currentList.filter((cat) => cat !== categoryName);
    } else {
      newCategories = [...currentList, categoryName];
    }

    if (newCategories.length > 0)
      params.set("category", newCategories.join(","));
    else params.delete("category");

    params.delete("view");

    router.push(`?${params.toString()}`, { scroll: false });
  };

  const clearAllFilters = () => {
    router.push(pathName, { scroll: false });
    setIsFilterOpen(false);
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current)
      scrollContainerRef.current.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    if (scrollContainerRef.current)
      scrollContainerRef.current.scrollBy({ left: 200, behavior: "smooth" });
  };

  const applyMobileFilters = (d: FilterDraft) => {
    const params = new URLSearchParams(searchParams.toString());

    if (d.price !== "all") params.set("price", d.price);
    else params.delete("price");

    if (d.difficulty) params.set("difficulty", d.difficulty);
    else params.delete("difficulty");

    if (d.categories.length) params.set("category", d.categories.join(","));
    else params.delete("category");

    params.delete("view");

    router.push(`?${params.toString()}`, { scroll: false });
    setIsMobileFilterOpen(false);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setIsFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { looksLoggedIn: isLoggedIn } = useUserContext();

  const difficultyLevels = ["Easy", "Medium", "Hard"];

  const FilterPill = ({ label, isActive, onClick, showX = false }: any) => (
    <button
      onClick={onClick}
      className={clsx(
        "px-4 py-2 rounded-full text-xs font-medium border transition-all flex items-center gap-1",
        isActive
          ? "bg-black dark:bg-[#454545] text-white border-black dark:border-[#f5f5f5] dark:border-[#454545]"
          : "bg-white dark:bg-[#1f1f1f] dark:bg-transparent text-gray-600 dark:text-[rgba(255,255,255,0.6)] dark:text-[#f0f0f0] border-gray-200 dark:border-[#454545] hover:border-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 dark:hover:border-[#454545]",
      )}
    >
      {label}
      {isActive && showX && <X size={12} />}
    </button>
  );

  return (
    <div className={cn("w-full relative font-poppins", poppins.className)}>
      <div className="flex items-center justify-between">
        
        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className={clsx(
            "flex items-center gap-2 px-5 py-1.5 rounded-full border-2 transition-all bg-white dark:bg-[#1f1f1f] md:hidden",
            isMobileFilterOpen ||
              categoryArray.length > 0 ||
              currentDifficulty ||
              currentPrice !== "all"
              ? "border-black dark:border-[#f5f5f5] shadow-sm"
              : "border-gray-300 dark:border-[#454545] text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:border-gray-400 dark:hover:border-[#454545]",
          )}
        >
          <SlidersHorizontal size={16} />
          <span className="">Filter</span>
          {(categoryArray.length > 0 ||
            currentDifficulty ||
            currentPrice !== "all") && (
            <span className="bg-black dark:bg-[#454545] text-white w-5 h-5 flex items-center justify-center rounded-full text-xs ml-1">
              {categoryArray.length +
                (currentDifficulty ? 1 : 0) +
                (currentPrice !== "all" ? 1 : 0)}
            </span>
          )}
          {/* <ChevronDown
                size={16}
                className={clsx(
                  "transition-transform duration-200",
                  isFilterOpen && "rotate-180",
                )}
              /> */}
        </button>
      </div>
      <MobileFilterSheet
        open={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        categories={categories}
        initial={{
          price: currentPrice,
          difficulty: currentDifficulty,
          categories: categoryArray,
        }}
        onApply={applyMobileFilters}
      />
      <div className="flex flex-col md:flex-row items-center gap-2 w-full justify-between">
        <div className="flex-1 relative group min-w-0 w-full">
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-[#1f1f1f] shadow-md border border-gray-200 dark:border-[#454545] rounded-full p-2 text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:bg-gray-50 dark:hover:bg-white/5 hover:scale-105 transition-all hidden md:flex"
          >
            <ChevronLeft size={16} />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex items-center gap-3 overflow-x-auto scrollbar-hide px-2 md:px-4 scroll-smooth border-r border-[#00000029] dark:border-[#454545]"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <button
              onClick={clearAllFilters}
              className={clsx(
                "flex items-center gap-2 px-5 py-1.5 rounded-full border whitespace-nowrap transition-all shrink-0",
                !currentLanguage
                  ? "bg-black dark:bg-[#454545] text-white border-black dark:border-[#f5f5f5] dark:border-[#454545] shadow-md"
                  : "bg-white dark:bg-[#1f1f1f] dark:bg-transparent border-gray-300 dark:border-[#454545] text-gray-700 dark:text-[rgba(255,255,255,0.7)] dark:text-[#f0f0f0] hover:bg-gray-50 dark:hover:bg-white/5",
              )}
            >
              <Compass size={16} />
              <span className={cn(" font-poppins font-light")}>Explore</span>
            </button>

            {languages?.map((language: any) => (
              <button
                key={language?._id}
                onClick={() => updateFilter("language", language?.languageType)}
                className={clsx(
                  "flex items-center gap-2 px-3 py-1.5 rounded-full border-2  whitespace-nowrap transition-all shrink-0",
                  language?.languageType?.toLowerCase() === currentLanguage?.toLowerCase()
                    ? "bg-black dark:bg-[#454545] text-white border-black dark:border-[#f5f5f5] dark:border-[#454545] "
                    : "bg-white dark:bg-[#1f1f1f] dark:bg-transparent border-gray-300 dark:border-[#454545] text-gray-700 dark:text-[rgba(255,255,255,0.7)] dark:text-[#f0f0f0] hover:bg-gray-50 dark:hover:bg-white/5 hover:border-gray-400 dark:hover:border-[#454545]",
                )}
              >
                <Image
                  width={18}
                  height={18}
                  className="rounded-sm"
                  src={`https://raw.githubusercontent.com/Codynn/icons/master/${language?.languageType.toLowerCase().trim().replace("#", "%23")}/${language?.languageType.toLowerCase().trim().replace("#", "%23")}-original.svg`}
                  alt="icon"
                />
                {language?.languageType}
              </button>
            ))}
          </div>

          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-[#1f1f1f] shadow-md border border-gray-200 dark:border-[#454545] rounded-full p-2 text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:bg-gray-50 dark:hover:bg-white/5 hover:scale-105 transition-all hidden md:flex"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* FILTER DROPDOWN */}
          <div className="relative hidden md:block" ref={filterRef}>
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={clsx(
                "flex items-center gap-2 px-5 py-1.5 rounded-full border-2 transition-all bg-white dark:bg-[#1f1f1f]",
                isFilterOpen ||
                  categoryArray.length > 0 ||
                  currentDifficulty ||
                  currentPrice !== "all"
                  ? "border-black dark:border-[#f5f5f5] shadow-sm"
                  : "border-gray-300 dark:border-[#454545] text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:border-gray-400 dark:hover:border-[#454545]",
              )}
            >
              <SlidersHorizontal size={16} />
              <span className="">Filter</span>
              {(categoryArray.length > 0 ||
                currentDifficulty ||
                currentPrice !== "all") && (
                <span className="bg-black dark:bg-[#454545] text-white w-5 h-5 flex items-center justify-center rounded-full text-xs ml-1">
                  {categoryArray.length +
                    (currentDifficulty ? 1 : 0) +
                    (currentPrice !== "all" ? 1 : 0)}
                </span>
              )}
              {/* <ChevronDown
                size={16}
                className={clsx(
                  "transition-transform duration-200",
                  isFilterOpen && "rotate-180",
                )}
              /> */}
            </button>

            {isFilterOpen && (
              <div className="absolute top-full right-0 mt-2 w-[340px] bg-white dark:bg-[#1f1f1f] border border-gray-100 rounded-2xl shadow-[0px_10px_30px_rgba(0,0,0,0.12)] z-50 p-5 animate-in fade-in slide-in-from-top-2 overflow-hidden flex flex-col max-h-[600px] dark:border-[#454545]">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-lg font-poppins">
                    Filter By
                  </h3>
                  <button
                    onClick={clearAllFilters}
                    className="text-xs text-red-500 hover:underline font-medium"
                  >
                    Reset All
                  </button>
                </div>

                <div className="overflow-y-auto custom-scrollbar space-y-5">
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Price
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["All", "Free", "Premium"].map((price) => {
                        const val = price.toLowerCase();
                        const isActive =
                          currentPrice === val ||
                          (val === "all" && !currentPrice);
                        return (
                          <FilterPill
                            key={price}
                            label={price}
                            isActive={isActive}
                            onClick={() =>
                              updateFilter("price", val === "all" ? null : val)
                            }
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div className="h-px bg-gray-100 dark:bg-[#262626] w-full" />

                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Difficulty
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {difficultyLevels.map((level) => (
                        <FilterPill
                          key={level}
                          label={level}
                          isActive={currentDifficulty === level}
                          onClick={() =>
                            updateFilter(
                              "difficulty",
                              currentDifficulty === level ? null : level,
                            )
                          }
                          showX={true}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="h-px bg-gray-100 dark:bg-[#262626] w-full" />

                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Categories
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {categories?.map((cat: any) => (
                        <FilterPill
                          key={cat._id}
                          label={cat.name}
                          isActive={categoryArray.includes(cat.name)}
                          onClick={() => handleCategoryToggle(cat.name)}
                          showX={true}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* <div className="hidden md:block">
            {isLoggedIn ? (
              <Link href={`/my-library`}>
                <button className="flex items-center gap-2 px-5 py-1 rounded-full border-2 font-poppins border-gray-300 dark:border-[#454545] bg-white dark:bg-[#1f1f1f] hover:bg-gray-50 dark:hover:bg-white/5 text-gray-700 dark:text-[rgba(255,255,255,0.7)]  transition-all">
                  <LibraryBig size={18} />
                  <span>My Library</span>
                </button>
              </Link>
            ) : (
              <LoginPopup
                trigger={
                  <button className="flex items-center gap-2 px-5 py-1 rounded-full border-2 font-poppins border-gray-300 dark:border-[#454545] bg-white dark:bg-[#1f1f1f] hover:bg-gray-50 dark:hover:bg-white/5 text-gray-700 dark:text-[rgba(255,255,255,0.7)]  transition-all">
                    <LibraryBig size={18} />
                    <span>My Library</span>
                  </button>
                }
              />
            )}
          </div> */}
        </div>
      </div>
    </div>
  );
}
