"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import clsx from "clsx";
import { useGetCourseCategories } from "@/services/Rquery/CourseQuery";
import { useGetAllLanguages } from "@/services/Rquery/LanguageQuery";
import { ChevronDown, Check, X, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { poppins } from "@/lib/fonts";

// Filters that should drop the "?view=" param (they switch to the results grid).
const FILTER_KEYS = ["search", "category", "difficulty", "price"];

type PanelKey = "languages" | "category" | "other";

const PANEL_TITLES: Record<PanelKey, string> = {
  languages: "Languages",
  category: "Category",
  other: "Other filters",
};

const difficultyLevels = ["Easy", "Medium", "Hard"];
const priceOptions = ["All", "Free", "Premium"];

const Chip = ({
  label,
  isActive,
  onClick,
  icon,
  showCheck = false,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
  showCheck?: boolean;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={clsx(
      "flex items-center gap-2 px-4 py-2 rounded-full text-sm border transition-all whitespace-nowrap",
      isActive
        ? "bg-black dark:bg-[#454545] text-white border-black dark:border-[#f5f5f5]"
        : "bg-white dark:bg-[#1f1f1f] text-gray-700 dark:text-[rgba(255,255,255,0.7)] border-gray-300 dark:border-[#454545] hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-white/5 dark:hover:border-[#454545]",
    )}
  >
    {icon}
    {label}
    {isActive && showCheck && <Check size={14} />}
  </button>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
    {children}
  </div>
);

export default function CourseMenuBarMobile() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathName = usePathname();

  const { data: CategoryData } = useGetCourseCategories();
  const categories = CategoryData?.data || [];
  const { data: languageData } = useGetAllLanguages();
  const languages = languageData?.languages || [];

  const [openPanel, setOpenPanel] = useState<PanelKey | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLanguage = searchParams.get("language");
  const currentDifficulty = searchParams.get("difficulty");
  const currentPrice = searchParams.get("price") || "all";
  const categoryParam = decodeURIComponent(searchParams.get("category") ?? "");
  const categoryArray = categoryParam
    ? categoryParam.split(",").filter(Boolean)
    : [];

  const otherCount =
    (currentDifficulty ? 1 : 0) + (currentPrice !== "all" ? 1 : 0);
  const hasAnyFilter =
    !!currentLanguage || categoryArray.length > 0 || otherCount > 0;

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null || value === "") params.delete(key);
    else params.set(key, value);
    if (FILTER_KEYS.includes(key)) params.delete("view");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handleCategoryToggle = (categoryName: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const next = categoryArray.includes(categoryName)
      ? categoryArray.filter((c) => c !== categoryName)
      : [...categoryArray, categoryName];

    if (next.length > 0) params.set("category", next.join(","));
    else params.delete("category");
    params.delete("view");

    router.push(`?${params.toString()}`, { scroll: false });
  };

  const clearAllFilters = () => {
    router.push(pathName, { scroll: false });
    setOpenPanel(null);
  };

  const togglePanel = (key: PanelKey) =>
    setOpenPanel((prev) => (prev === key ? null : key));

  // Close the panel when clicking outside the menu bar.
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenPanel(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPanel(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const TopButton = ({
    panel,
    label,
    badge,
  }: {
    panel: PanelKey;
    label: string;
    badge?: string | number | null;
  }) => {
    const isOpen = openPanel === panel;
    const isActive = !!badge;
    return (
      <button
        type="button"
        onClick={() => togglePanel(panel)}
        aria-expanded={isOpen}
        className={clsx(
          "flex items-center justify-center gap-1 px-3 py-1.5 rounded-full text-[13px] border transition-all whitespace-nowrap min-w-0",
          isOpen || isActive
            ? "bg-gray-900 text-white border-gray-900 dark:border-[#f5f5f5]"
            : "bg-gray-100 dark:bg-[#262626] text-gray-700 dark:text-[rgba(255,255,255,0.7)] border-transparent hover:bg-gray-200 dark:hover:bg-[#333333]",
        )}
      >
        <span>{label}</span>
        {badge ? (
          <span className="max-w-[56px] text-[8px] rounded-full px-1 pt-0.5 flex items-center justify-center bg-white dark:bg-[#1f1f1f] text-black dark:text-[#f5f5f5]">
            {badge}
          </span>
        ) : null}
        <ChevronDown
          size={14}
          className={clsx(
            "transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>
    );
  };

  return (
    <div
      ref={containerRef}
      className={cn("w-full relative font-poppins", poppins.className)}
    >
      

      {/* Top-level filter buttons */}
      <div className="flex items-center gap-2">
        <TopButton
          panel="languages"
          label="Languages"
          badge={currentLanguage ? 1 : null}
        />
        <TopButton
          panel="category"
          label="Category"
          badge={categoryArray.length || null}
        />
        <TopButton panel="other" label="Other" badge={otherCount || null} />

        {hasAnyFilter && (
          <button
            type="button"
            onClick={clearAllFilters}
            aria-label="Reset all filters"
            title="Reset all filters"
            className="ml-auto flex items-center gap-1 px-2 py-1.5 rounded-full text-[13px] text-red-500 hover:bg-red-50 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Expanded panel */}
      {openPanel && (
        <div
          role="dialog"
          aria-label={PANEL_TITLES[openPanel]}
          className="mt-3 flex flex-col max-h-[60vh] rounded-2xl border border-gray-100 bg-white dark:bg-[#1f1f1f] shadow-[0px_10px_30px_rgba(0,0,0,0.08)] animate-in fade-in slide-in-from-top-2 overflow-hidden dark:border-[#454545]"
        >
          {/* Panel header: title + close (closes only this panel) */}
          <div className="flex items-center justify-between px-4 md:px-5 py-3 border-b border-gray-100 shrink-0 dark:border-[#454545]">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-[#f5f5f5]">
              {PANEL_TITLES[openPanel]}
            </h2>
            <button
              type="button"
              onClick={() => setOpenPanel(null)}
              aria-label={`Close ${PANEL_TITLES[openPanel]} filter`}
              className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-[#262626] text-gray-600 dark:text-[rgba(255,255,255,0.6)] hover:bg-gray-200 hover:text-black transition-colors dark:hover:bg-[#333333] dark:hover:text-[#f5f5f5]"
            >
              <X size={16} />
            </button>
          </div>

          <div className="p-4 md:p-5 overflow-y-auto">
            {openPanel === "languages" && (
              <div className="flex flex-wrap gap-2">
                <Chip
                  label="All"
                  isActive={!currentLanguage}
                  onClick={() => updateFilter("language", null)}
                />
                {languages.map((language: any) => {
                  const type: string = language?.languageType ?? "";
                  const iconKey = type.toLowerCase().trim().replace("#", "%23");
                  return (
                    <Chip
                      key={language?._id}
                      label={type}
                      isActive={type?.toLowerCase() === currentLanguage?.toLowerCase()}
                      onClick={() =>
                        updateFilter(
                          "language",
                          type === currentLanguage ? null : type,
                        )
                      }
                      icon={
                        <Image
                          width={18}
                          height={18}
                          className="rounded-sm"
                          src={`https://raw.githubusercontent.com/Codynn/icons/master/${iconKey}/${iconKey}-original.svg`}
                          alt=""
                        />
                      }
                    />
                  );
                })}
              </div>
            )}

            {openPanel === "category" && (
              <div className="flex flex-wrap gap-2">
                {categories.length === 0 && (
                  <p className="text-sm text-gray-400">
                    No categories available.
                  </p>
                )}
                {categories.map((cat: any) => (
                  <Chip
                    key={cat._id}
                    label={cat.name}
                    isActive={categoryArray.includes(cat.name)}
                    onClick={() => handleCategoryToggle(cat.name)}
                    showCheck
                  />
                ))}
              </div>
            )}

            {openPanel === "other" && (
              <div className="space-y-5">
                <div>
                  <SectionTitle>Price</SectionTitle>
                  <div className="flex flex-wrap gap-2">
                    {priceOptions.map((price) => {
                      const val = price.toLowerCase();
                      return (
                        <Chip
                          key={price}
                          label={price}
                          isActive={currentPrice === val}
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
                  <SectionTitle>Difficulty</SectionTitle>
                  <div className="flex flex-wrap gap-2">
                    {difficultyLevels.map((level) => (
                      <Chip
                        key={level}
                        label={level}
                        isActive={currentDifficulty === level}
                        onClick={() =>
                          updateFilter(
                            "difficulty",
                            currentDifficulty === level ? null : level,
                          )
                        }
                        showCheck
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
