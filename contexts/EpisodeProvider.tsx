"use client";

import { createContext, useContext, useState } from "react";

export interface IEpisodeBase {
  _id: string;
  videoContentId: string;
  videoUrl: string;
  episodeNumber: number;
  episodeTitle: string;
  publishedDate: string;
  duration: string;
  summary: any;
  createdAt: string;
  updatedAt: string;
  slug: string;
}
export interface IVideoCourseBase {
  _id: string;
  id?: string;
  courseCategory: string[];
  language: string;
  courseName: string;
  description: string;
  price: number;
  priceType: "codecoins" | "rupees";
  rewardCoins: number;
  hadDiscount: boolean;
  discountPrice: number;
  seoTitle?: string;
  seoDescription?: string;
  isFeatured: boolean;
  slug: string;
  approved: boolean;
  isCertified: boolean;
  enrollmentCount?: number;
  rewardedPremium?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IVideoCourseDetail extends IVideoCourseBase {
  episodes: IEpisodeBase[];
}

interface VideoContentContextType {
  videoCourseData: IVideoCourseDetail | null;
  setVideoCourseData: (data: IVideoCourseDetail | null) => void;
}

const VideoContentContext = createContext<VideoContentContextType | undefined>(
  undefined
);

export const VideoContentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [videoCourseData, setVideoCourseData] =
    useState<IVideoCourseDetail | null>(null);

  return (
    <VideoContentContext.Provider
      value={{ videoCourseData, setVideoCourseData }}
    >
      {children}
    </VideoContentContext.Provider>
  );
};

export const useVideoContent = () => {
  const context = useContext(VideoContentContext);
  if (!context) {
    throw new Error("useVideoContent must be used within a VideoContentProvider");
  }
  return context;
};
