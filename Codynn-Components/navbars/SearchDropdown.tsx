"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getAllChallenges,
  getAllCourses,
  getChallengeCategories,
} from "../services/challengeServicesClient";
import { exploreUrl, useSearchResources } from "../services/searchResources";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { normal_poppins } from "../lib/fonts";
import Bundles from "../components/Bundles";
import CourseCard from "../components/CourseCard";
import { DomainUrl } from "../constants/DomainUrl";
import { Search as SearchIcon } from "lucide-react";

interface SearchDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const SearchDropdown: React.FC<SearchDropdownProps> = ({
  isOpen,
  onClose,
  searchQuery,
  setSearchQuery,
}) => {
  const router = useRouter();
  // Local state: the navbar isn't wrapped in a FiltersProvider in every app,
  // so the shared filters context would be a no-op here.
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Fetch all challenges for trending section
  const { data: challengesData, isLoading: challengesLoading } = useQuery({
    queryKey: ["allChallenges"],
    queryFn: getAllChallenges,
    enabled: isOpen && searchQuery === "",
  });

  // Fetch a few courses for the default (no query) courses section
  const { data: coursesData, isLoading: coursesLoading } = useQuery({
    queryKey: ["allCoursesPreview"],
    queryFn: () => getAllCourses(3),
    enabled: isOpen && searchQuery === "",
  });

  // Fetch challenge categories
  const { data: categoriesData, isLoading: categoriesLoading } = useQuery({
    queryKey: ["challengeCategories"],
    queryFn: getChallengeCategories,
    enabled: isOpen,
  });

  // Fetch search results when user types
  const { results: searchResults, isLoading: searchLoading } =
    useSearchResources(searchQuery, { enabled: isOpen, limit: 5 });

  const challenges = challengesData?.data || [];
  const courses = coursesData?.allCourse || [];
  const categories = categoriesData?.challenge_categories || [];

  // Get search suggestions from API results
  const searchSuggestions = searchResults.all;

  // Get trending challenges (top 3 with highest ratings)
  const categoryChallenges = selectedCategory
    ? challenges.filter((c: any) =>
        (c.category || []).some(
          (cat: any) => cat?.category?.toLowerCase() === selectedCategory,
        ),
      )
    : challenges;
  const trendingChallenges = [...categoryChallenges]
    .sort((a: any, b: any) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 3);

  // Filter challenges by search query
  const filteredChallenges =
    searchQuery !== ""
      ? challenges
          .filter(
            (c: any) =>
              c.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
              c.description?.toLowerCase().includes(searchQuery.toLowerCase()),
          )
          .sort((a: any, b: any) => (b.rating || 0) - (a.rating || 0))
          .slice(0, 3)
      : trendingChallenges;

  if (!isOpen) return null;

  return (
    <div
      className={`${normal_poppins.className} absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white rounded-2xl shadow-lg border border-gray-200 z-50 max-h-[600px] overflow-y-auto w-[900px] dark:bg-[#1f1f1f] dark:border-[#454545]`}
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      onClick={(e) => e.stopPropagation()}
    >
      <style>{`
        [style*="scrollbar-width: none"]::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div className="p-6 space-y-6">
        {searchQuery === "" && (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 dark:text-[rgba(255,255,255,0.8)]">
              Trending on Challenges
            </h3>
            <div className="flex flex-wrap gap-2">
              {categories.slice(0, 6).map((category: any, idx: number) => {
                const isSelected =
                  selectedCategory === category.category.toLowerCase();
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      const value = category.category.toLowerCase();
                      setSelectedCategory((prev) =>
                        prev === value ? null : value,
                      );
                    }}
                    className={`px-3 py-1.5 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-black text-white border-black dark:bg-[#f5f5f5] dark:text-black dark:border-[#f5f5f5]"
                        : "bg-white border-gray-300 text-gray-700 hover:border-black hover:bg-gray-50 dark:bg-[#262626] dark:border-[#454545] dark:text-[#f5f5f5] dark:hover:border-[#f5f5f5] dark:hover:bg-[#333333]"
                    }`}
                  >
                    {category.category}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Start with these favorites Section - ONLY when no search */}
        {searchQuery === "" && (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 dark:text-[rgba(255,255,255,0.8)]">
              Start with these favorites
            </h3>

            {challengesLoading || categoriesLoading ? (
              <div className="flex justify-center items-center h-40">
                <p className="text-gray-500 text-sm dark:text-[rgba(255,255,255,0.6)]">Loading...</p>
              </div>
            ) : filteredChallenges.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredChallenges.map((challenge: any, index: number) => (
                  <div
                    key={challenge._id}
                    onClick={() => {
                      router.push(
                        `${DomainUrl}/challenges/${(challenge as any).slug}`,
                      );
                      onClose();
                    }}
                    className="cursor-pointer"
                  >
                    <Bundles
                      index={index}
                      challenge={challenge}
                      saved={false}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex justify-center items-center h-40">
                <p className="text-gray-500 text-sm dark:text-[rgba(255,255,255,0.6)]">No challenges available</p>
              </div>
            )}
          </div>
        )}

        {/* Popular courses - ONLY when no search */}
        {searchQuery === "" && (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 dark:text-[rgba(255,255,255,0.8)]">
              Popular courses
            </h3>

            {coursesLoading ? (
              <div className="flex justify-center items-center h-40">
                <p className="text-gray-500 text-sm dark:text-[rgba(255,255,255,0.6)]">Loading...</p>
              </div>
            ) : courses.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {courses.slice(0, 3).map((course: any) => (
                  <Link
                    key={course._id}
                    href={`${DomainUrl}/courses/${course.slug || course._id}`}
                    onClick={onClose}
                    className="cursor-pointer rounded-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                  >
                    <CourseCard course={course} />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex justify-center items-center h-40">
                <p className="text-gray-500 text-sm dark:text-[rgba(255,255,255,0.6)]">No courses available</p>
              </div>
            )}
          </div>
        )}

        {/* Search Suggestions - ONLY when searching */}
        {searchQuery !== "" && (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 dark:text-[rgba(255,255,255,0.8)]">
              Suggestions for &quot;{searchQuery}&quot;
            </h3>

            {searchLoading ? (
              <div className="flex justify-center items-center h-40">
                <p className="text-gray-500 text-sm dark:text-[rgba(255,255,255,0.6)]">Loading suggestions...</p>
              </div>
            ) : searchSuggestions.length > 0 ? (
              <div className="space-y-2">
                {searchSuggestions.map((suggestion) => (
                  <Link
                    key={`${suggestion.type}-${suggestion._id}`}
                    href={suggestion.url}
                    onClick={() => {
                      onClose();
                      setSearchQuery("");
                    }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:hover:bg-[#1f1f1f]"
                  >
                    <SearchIcon
                      size={18}
                      className="text-gray-400 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 truncate dark:text-[#f5f5f5]">
                        {suggestion.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-[rgba(255,255,255,0.6)]">
                        {[suggestion.typeLabel, ...suggestion.meta].join(" · ")}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex justify-center items-center h-40">
                <p className="text-gray-500 text-sm dark:text-[rgba(255,255,255,0.6)]">
                  No suggestions found for &quot;{searchQuery}&quot;
                </p>
              </div>
            )}
          </div>
        )}

        {/* Footer Links */}
        <div className="flex gap-4 justify-center text-xs border-t pt-4">
          {searchQuery !== "" && (
            <>
              <Link
                href={exploreUrl(searchQuery)}
                className="text-gray-600 hover:text-black transition-colors cursor-pointer dark:text-[rgba(255,255,255,0.8)] dark:hover:text-[#f5f5f5]"
                onClick={onClose}
              >
                View all results
              </Link>
              <span className="text-gray-300">|</span>
            </>
          )}
          <Link
            href={`${DomainUrl}/courses`}
            className="text-gray-600 hover:text-black transition-colors cursor-pointer dark:text-[rgba(255,255,255,0.8)] dark:hover:text-[#f5f5f5]"
            onClick={() => {
              onClose();
              setSearchQuery("");
            }}
          >
            Browse All Courses
          </Link>
          <Link
            href={`${DomainUrl}/challenges/bundles`}
            className="text-gray-600 hover:text-black transition-colors cursor-pointer dark:text-[rgba(255,255,255,0.8)] dark:hover:text-[#f5f5f5]"
            onClick={() => {
              onClose();
              setSearchQuery("");
            }}
          >
            Browse All Challenges
          </Link>
          <span className="text-gray-300">|</span>
          <button
            onClick={() => {
              onClose();
              setSearchQuery("");
            }}
            className="text-gray-600 hover:text-black transition-colors cursor-pointer dark:text-[rgba(255,255,255,0.8)] dark:hover:text-[#f5f5f5]"
          >
            Clear Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchDropdown;
