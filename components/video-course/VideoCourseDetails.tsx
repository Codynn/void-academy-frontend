"use client";
import { poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { useState } from "react";
// import CourseEnroll from "./CourseEnroll";
import Progress from "@/components/utils/Progress";
import VideoCourseEnroll from "./VideoCourseEnroll";
import { useEnrollmentCheckup } from "@/services/Rquery/VideoCourseQuery";

const VideoCourseDetails = ({ courseData }: { courseData: any }) => {
  const [showFull, setShowFull] = useState(false);

  const { data: enrollmentData, isLoading: enrollmentLoading } =
    useEnrollmentCheckup(courseData?.data?.videoCourse?.slug);

  console.log("enrollmentData: ", enrollmentData);

  // Extract only the first sentence
  const [firstSentence, secondSentence] =
    courseData?.data?.videoCourse.description?.split(". ") || [];

  const remainingText = courseData?.data?.videoCourse.description?.substring(
    firstSentence?.length + secondSentence?.length + 2,
  );

  return (
    <section
      className={cn(
        "md-1:w-full min-w-[38%] w-[38%]  space-y-5",
        poppins.className,
      )}
    >
      <h1
        className={cn(
          `font-semibold text-[50px] sm:text-[60px] tracking-tighter leading-[3rem] sm:leading-[4.5rem] ${poppins.className}`,
        )}
      >
        {courseData?.data?.videoCourse.courseName}
      </h1>
      <p className=" tracking-normal h-fit text-black/40 dark:text-[rgba(255,255,255,0.4)] mt-3 text-justify text-[12px] sm:text-[13px] leading-tight">
        {firstSentence} {secondSentence}{" "}
        {!showFull && (
          <button
            onClick={() => setShowFull(!showFull)}
            className=" inline text-black/60 dark:text-[rgba(255,255,255,0.6)] ml-1"
          >
            See more
          </button>
        )}
        <span
          className={`transition-all duration-500 ease-in-out ${
            showFull
              ? "opacity-100 visibility-visible inline max-h-[1000px]"
              : "opacity-0 visibility-hidden max-h-0"
          } overflow-hidden block`}
        >
          {remainingText}
        </span>
        {showFull && (
          <button
            onClick={() => setShowFull(!showFull)}
            className="block text-sm text-black/60 dark:text-[rgba(255,255,255,0.6)]"
          >
            See less
          </button>
        )}
      </p>

      {enrollmentData?.enrolled ? (
        <div>
          <p className="font-medium text-lg">
            {courseData?.data?.videoCourse.progress == 100
              ? "Completed!"
              : courseData?.data?.videoCourse.progress >= 80
                ? "Almost there!"
                : courseData?.data?.videoCourse.progress >= 40
                  ? "Making Progress!"
                  : "Getting Started!"}
          </p>
          <Progress
            className=""
            val={parseInt(courseData?.data?.videoCourse.progress || 0)}
          />
        </div>
      ) : (
        <div className="space-y-2">
          <h3 className="font-medium text-lg">Get Started!</h3>
          <VideoCourseEnroll
            courseId={courseData?.data?.videoCourse._id}
            price={courseData?.data?.videoCourse.price}
            slug={courseData?.data?.videoCourse.slug}
          />
        </div>
      )}

      <section className="md-1:w-full md-1:p-0">
        <h2 className="text-lg sm:text-2xl font-semibold">Course Details</h2>
        <div className="grid grid-cols-2 gap-y-2 text-sm sm:text-base mt-2">
          <p className=" font-medium">
            Language:
            <span className="font-normal text-[#757575] dark:text-[rgba(255,255,255,0.6)]">
              {"  "}
              {courseData?.data?.videoCourse.language}
            </span>
          </p>
          <p className="font-medium">
            Category:{" "}
            {courseData?.data?.videoCourse?.courseCategory.map(
              (category: any, i: number) => (
                <span key={i} className="font-normal text-[#757575] dark:text-[rgba(255,255,255,0.6)]">
                  {i !== 0 && ", "}
                  {category.name}
                </span>
              ),
            )}
          </p>
          <p className="font-medium">
            Certificate: <span className="font-normal text-[#0d9f00]">Yes</span>
          </p>
        </div>
      </section>
    </section>
  );
};

export default VideoCourseDetails;
