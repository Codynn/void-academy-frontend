"use client";

import { normal_poppins, thin_poppins } from "@/lib/fonts";
import { type SetStateAction, use, useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import Image from "next/image";
import clsx from "clsx";
import { getCourseDataWithParams } from "@/lib/getCourseData";
import SearchWrapper from "./SearchWrapper";
import { set } from "date-fns";
import settingIcon from '@/public/course/settingIcon.svg';
import { useGetCourseCategories } from "@/services/Rquery/CourseQuery";

const SearchScreen = ({
  setShowSearchScreen,
  
}: {
  setShowSearchScreen: React.Dispatch<SetStateAction<boolean>>;
 
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchValue, setSearchValue] = useState(
    searchParams.get("search") || ""
  );
  const [showFilters, setShowFilters] = useState(true);

  //API CALLS
  const { data: CategoryData, isLoading } = useGetCourseCategories();

  const price = searchParams.get("price") ?? "";
  const category = decodeURIComponent(searchParams.get("category") ?? "");
  const difficulty = searchParams.get("difficulty") ?? "";
  let categoryArray = category.split(",").map((category) => category.trim());

  const handleDifficultyFilter = (_difficulty: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (difficulty === _difficulty) {
      params.delete("difficulty");
    } else {
      params.set("difficulty", _difficulty);
    }
    router.push(`?${params.toString()}`);
  };

  const handleCategoryFilter = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const currentCategories = params.get("category") || "";

    let newCategories: string[];
    if (currentCategories.includes(category)) {
      newCategories = currentCategories
        .split(",")
        .filter((cat) => cat !== category);
    } else {
      newCategories = [
        ...currentCategories.split(",").filter(Boolean),
        category,
      ];
    }

    if (newCategories.length > 0) {
      params.set("category", newCategories.join(","));
    } else {
      params.delete("category");
    }

    router.push(`?${params.toString()}`);
  };

  const handlePriceFilter = (price: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!price) {
      params.delete("price");
    } else {
      params.set("price", price);
    }
    router.push(`?${params.toString()}`);
  };

  const debouncedSearch = useDebouncedCallback((query: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("search", query);
    router.push(`?${params.toString()}`);
  }, 0);

  const [searchData, setSearchData] = useState([]);

  const hasParams = Object.keys(searchParams).length > 0;

  const fetchSearch = async () => {
    const [courseData] = await Promise.all([
      hasParams ? getCourseDataWithParams(searchParams) : { allCourse: [] },
    ]);

    setSearchData(courseData?.allCourse);
  };
  useEffect(() => {
    fetchSearch();
  }, [searchParams]);

  useEffect(() => {
    if (searchValue !== "") {
      setShowFilters(false);
    }else{
      setShowFilters(true);
    }
  }, [searchValue]);

  return (
    <div
      onClick={() => setShowSearchScreen(false)}
      className={`fixed text-[14px] overflow-x-hidden backdrop-blur-sm bg-[#EDEDED] bg-opacity-[0.5] dark:bg-black/60 px-10 p-24 md:p-24 left-0 top-0 h-screen w-screen overflow-y-scroll mx-auto z-[500] dark:bg-[#333333]`}
    >
      <div className="w-full md:w-[60vw] mx-auto flex-col gap-8 h-fit flex justify-center items-center ">
        <div className="w-full flex items-center relative">
          <input
            onClickCapture={() => setShowFilters(false)}
            value={searchValue}
            onChange={(e) => {
              setSearchValue(e.target.value);
              debouncedSearch(e.target.value.trim());
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setShowSearchScreen(false);
              }
            }}
            onClick={(e) => e.stopPropagation()}
            autoFocus
            tabIndex={0}
            type="text"
            className="rounded-full pl-14 w-full focus:outline-double bg-white dark:bg-[#1f1f1f] px-4 py-2"
            placeholder="Search Questions"
          />
          <Search className="absolute top-[20%] left-4" color="gray" />
        </div>
        <div>
          <button
            className={`flex flex-col items-center ${normal_poppins.className} text-xl`}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowFilters((c) => !c);
            }}
          >
            <span className="flex items-center gap-2">
              <Image
                src={settingIcon}
                width={22}
                height={20}
                alt="setting"
              />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </span>
            <ChevronUp
              className={clsx(
                "transition-all duration-300",
                !showFilters && "rotate-180"
              )}
            />
          </button>
        </div>
        {showFilters && (
          <div className="flex-col gap-6 h-fit flex justify-center items-center">
            <div className={`${thin_poppins.className} text-xl -mb-4`}>
              Difficulty
            </div>

            <div className="flex gap-2 ">
              {["Easy", "Medium", "Hard"].map((diff) => (
                <button
                  key={diff}
                  onClick={(e) => {
                    handleDifficultyFilter(diff);
                    e.stopPropagation();
                  }}
                  className={`border transition-all duration-300 ${
                    difficulty === diff
                      ? "bg-black dark:bg-[#454545] text-white"
                      : "bg-transparent text-black dark:text-[#f5f5f5]"
                  } text-[14px] border-black dark:border-[#f5f5f5] rounded-full px-4 py-1`}
                >
                  {diff.charAt(0).toUpperCase() + diff.slice(1)}
                </button>
              ))}
            </div>

            <div className={`${thin_poppins.className} text-xl -mb-4`}>
              Categories
            </div>

            <div className="flex gap-2 flex-wrap">
              {CategoryData?.data?.map((category: CourseCategory) => (
                <button
                  key={category._id}
                  style={{
                    backgroundColor: categoryArray.includes(category.name)
                      ? "black"
                      : "transparent",
                    color: categoryArray.includes(category.name)
                      ? "white"
                      : "black",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCategoryFilter(category.name);
                  }}
                  className={`text-[14px] transition-colors duration-300 border border-[#383838] rounded-full px-3 py-1 dark:border-[#f5f5f5]`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className={`${thin_poppins.className} text-xl -mb-4`}>
              Price
            </div>

            <div className="flex sm-1:flex-col gap-2">
              {["", "premium", "free"].map((priceOption) => (
                <button
                  key={priceOption}
                  onClick={(e) => {
                    handlePriceFilter(priceOption);
                    e.stopPropagation();
                  }}
                  style={{
                    backgroundColor:
                      price === priceOption ? "#000" : "transparent",
                    color: price === priceOption ? "#fff" : "#000",
                  }}
                  className={`rounded-full transition-colors duration-300 w-32 text-center px-8 py-1 border border-black dark:border-[#f5f5f5]`}
                >
                  {priceOption === ""
                    ? "All"
                    : priceOption.charAt(0).toUpperCase() +
                      priceOption.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}

        {searchData?.length > 0 && searchValue !== "" && (
          <SearchWrapper courses={searchData} />
        )}
      </div>
    </div>
  );
};

export default SearchScreen;
