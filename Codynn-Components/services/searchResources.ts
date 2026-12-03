"use client";

import { useQuery } from "@tanstack/react-query";
import { DomainUrl } from "../constants/DomainUrl";
import { masterSearch } from "./challengeServicesClient";

export type SearchResourceType =
  | "course"
  | "challengeBundle"
  | "challenge"
  | "question";

export interface SearchResult {
  _id: string;
  title: string;
  type: SearchResourceType;
  typeLabel: string;
  /** Absolute URL — each resource type is served by a different Next app. */
  url: string;
  meta: string[];
  /** Original API document, for the card renderers. */
  raw: any;
}

export const SEARCH_TYPE_LABEL: Record<SearchResourceType, string> = {
  course: "Course",
  challengeBundle: "Challenge Bundle",
  challenge: "Individual Challenge",
  question: "Question",
};

/**
 * Detail page for a search result. Every type lives under a different basePath
 * (`/courses`, `/challenges`, `/resources`), so these are absolute URLs.
 */
export const resourceUrl = (type: SearchResourceType, item: any): string => {
  switch (type) {
    case "course":
      return `${DomainUrl}/courses/${item?.slug || item?._id}`;
    case "challengeBundle":
      return `${DomainUrl}/challenges/${item?.slug || item?._id}`;
    case "challenge":
      return `${DomainUrl}/challenges/singleQuestion/${item?._id}`;
    case "question":
      return `${DomainUrl}/resources/questions/${item?.slug || item?._id}`;
    default:
      return DomainUrl;
  }
};

const capitalize = (value?: string) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : "";

const toResult = (type: SearchResourceType, item: any): SearchResult => {
  const meta: (string | undefined | false)[] = [];
  let title = "";

  if (type === "course") {
    title = item?.courseName;
    meta.push(
      item?.language,
      item?.duration,
      Number(item?.price) > 0
        ? `${item.price} ${item?.priceType === "rupees" ? "NPR" : "coins"}`
        : "Free",
    );
  } else if (type === "challengeBundle") {
    title = item?.name;
    const category = Array.isArray(item?.category)
      ? item?.category?.[0]?.category
      : item?.category?.category;
    meta.push(
      category,
      item?.days && `${item.days} days`,
      Number(item?.coinPrice) > 0 ? `${item.coinPrice} coins` : "Free",
    );
  } else if (type === "challenge") {
    title = item?.title || item?.question;
    meta.push(capitalize(item?.difficulty));
  } else {
    title = item?.question;
    meta.push(
      item?.number != null && `#${item.number}`,
      capitalize(item?.difficulty),
      Array.isArray(item?.category) ? item?.category?.[0] : item?.category,
    );
  }

  return {
    _id: item?._id,
    title: title || "Untitled",
    type,
    typeLabel: SEARCH_TYPE_LABEL[type],
    url: resourceUrl(type, item),
    meta: meta.filter(Boolean) as string[],
    raw: item,
  };
};

export interface NormalizedSearchResults {
  courses: SearchResult[];
  challengeBundles: SearchResult[];
  challenges: SearchResult[];
  questions: SearchResult[];
  all: SearchResult[];
  total: number;
}

export const normalizeSearchResults = (
  data: any,
): NormalizedSearchResults => {
  const courses = (data?.courses || []).map((item: any) =>
    toResult("course", item),
  );
  const challengeBundles = (data?.challengeBundles || []).map((item: any) =>
    toResult("challengeBundle", item),
  );
  const challenges = (data?.challenges || []).map((item: any) =>
    toResult("challenge", item),
  );
  const questions = (data?.questions || []).map((item: any) =>
    toResult("question", item),
  );

  const all = [
    ...challenges,
    ...courses,
    ...challengeBundles,
    ...questions,
  ];

  return {
    courses,
    challengeBundles,
    challenges,
    questions,
    all,
    total: all.length,
  };
};

/**
 * Shared by the navbar dropdown and the `/resources/explore` page so both show
 * exactly the same results (same query key => one request between them).
 */
export const useSearchResources = (
  query: string,
  { enabled = true, limit = 5 }: { enabled?: boolean; limit?: number } = {},
) => {
  const trimmed = query.trim();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["searchChallenges", trimmed, limit],
    queryFn: () => masterSearch(trimmed, limit),
    enabled: enabled && trimmed !== "",
    staleTime: 1000 * 60,
  });

  return {
    results: normalizeSearchResults(data?.data),
    isLoading,
    isError,
  };
};

/** Where the navbar search sends the user when Enter is pressed. */
export const exploreUrl = (query: string) =>
  `${DomainUrl}/resources/explore${
    query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""
  }`;
