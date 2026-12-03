import { Skeleton } from "@/components/ui/skeleton";

// Mirrors CourseCard's structure: thumbnail, category/date row, title,
// description lines, price + button row. Keep this in sync if CourseCard's
// layout changes.
export const CourseCardSkeleton = () => (
  <div className="w-full h-[400px] rounded-xl border border-gray-100 bg-white dark:bg-[#1f1f1f] overflow-hidden shadow-sm dark:border-[#454545]">
    <Skeleton className="h-[180px] w-full rounded-none" />
    <div className="p-5 px-7 space-y-4">
      <div className="flex justify-between">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-16" />
      </div>
      <Skeleton className="h-5 w-3/4" />
      <div className="space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </div>
      <div className="flex justify-between pt-6">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-20 rounded-xl" />
      </div>
    </div>
  </div>
);

export const CourseCardSkeletonGrid = ({ count = 6 }: { count?: number }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <CourseCardSkeleton key={i} />
    ))}
  </div>
);

export default CourseCardSkeleton;

// Mirrors VideoCard: 200px thumbnail, category, title, 2-line description, duration + Enroll.
export const VideoCardSkeleton = () => (
  <div className="w-full h-[400px] rounded-xl bg-white dark:bg-[#1f1f1f] overflow-hidden">
    <Skeleton className="h-[200px] w-full rounded-t-xl rounded-b-none" />
    <div className="p-5 px-7 space-y-3">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-5 w-3/4" />
      <div className="space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </div>
      <div className="flex justify-between items-center pt-10">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-8 w-20 rounded-xl" />
      </div>
    </div>
  </div>
);

export const VideoCardSkeletonGrid = ({ count = 6 }: { count?: number }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <VideoCardSkeleton key={i} />
    ))}
  </div>
);
