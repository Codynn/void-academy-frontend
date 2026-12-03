import { poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import Link from "next/link";
import ExpandableText from "./ExpandableText";
import {
  ChartColumn,
  Clock,
  Globe,
  LayoutGrid,
} from "lucide-react";
import { parseRequirements } from "@/helpers/helpers";

const CourseDetails = ({ courseData }: { courseData: any }) => {
  const course = courseData?.data?.course;
  const fullDescription: string = course?.courseDescription || "";

  // Show the first two sentences up front; the rest lives in the collapsed part
  // of ExpandableText but stays in the server-rendered HTML for crawlers.
  // Split AFTER sentence punctuation so the punctuation (and any line breaks)
  // are kept, and a one-sentence description no longer renders "undefined".
  const sentences = fullDescription.split(/(?<=[.!?])[ \t]+/);
  const intro = sentences.slice(0, 2).join(" ");
  const remainingText = sentences.slice(2).join(" ");

  // authorId is populated with the referenced Author document by the API.
  const author = course?.authorId;
  // Hide the role line when it just repeats the author's name.
  const authorRole =
    author?.workRole &&
    String(author.workRole).trim().toLowerCase() !==
      String(author.name || "")
        .trim()
        .toLowerCase()
      ? author.workRole
      : null;

  const requirements = parseRequirements(course?.requirement);

  return (
    <section
      className={cn(
        "md-1:w-full min-w-[30%] w-[30%]  space-y-5",
        poppins.className,
      )}
    >
      <h1
        className={cn(
          `font-semibold text-[50px] sm:text-[55px] tracking-tighter leading-[3rem] sm:leading-[4.5rem] ${poppins.className}`,
        )}
      >
        {course?.courseName}
      </h1>

      <ExpandableText intro={intro} remainingText={remainingText} />

      <div className="space-y-2">
        <span className="font-medium text-lg">Start Learning</span>
      </div>

      <section className="md-1:w-full md-1:p-0 mt-1">
        <h2 className="text-lg sm:text-[22px] font-semibold">Course Details</h2>
        <div className="grid grid-cols-2 gap-y-3 gap-x-3 text-sm sm:text-base mt-3">
          {course?.language &&
            String(course.language).trim().toLowerCase() !== "none" && (
              <div className="flex min-w-0 max-w-full p-3 py-1 rounded-xl border border-[#000000CC] dark:border-[#454545] gap-4 items-center text-[#000000B2] dark:text-[rgba(255,255,255,0.7)]">
                <div className="size-[24px]">
                  <Globe size={24} strokeWidth={1.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-normal text-sm truncate">Language</p>
                  <span className="font-medium leading-1 text-lg text-black dark:text-[#f5f5f5] line-clamp-1 truncate">
                    {course?.language}
                  </span>
                </div>
              </div>
            )}
          {course?.duration && (
            <div className="flex min-w-0 max-w-full p-3 py-1 rounded-xl border border-[#000000CC] dark:border-[#454545] gap-4 items-center text-[#000000B2] dark:text-[rgba(255,255,255,0.7)]">
              <div className="size-[24px]">
                <Clock size={24} strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-normal text-sm truncate">Duration</p>
                <span className="font-medium leading-1 text-lg text-black dark:text-[#f5f5f5] line-clamp-1 truncate">
                  {course?.duration}
                </span>
              </div>
            </div>
          )}
          {course?.difficulty && (
            <div className="flex min-w-0 max-w-full p-3 py-1 rounded-xl border border-[#000000CC] dark:border-[#454545] gap-4 items-center text-[#000000B2] dark:text-[rgba(255,255,255,0.7)]">
              <div className="size-[24px]">
                <ChartColumn size={24} strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-normal text-sm truncate">Difficulty: </p>
                <span className="font-medium leading-1 text-lg text-black dark:text-[#f5f5f5] capitalize line-clamp-1 truncate">
                  {course?.difficulty}
                </span>
              </div>
            </div>
          )}
          {course?.courseCategory?.length > 0 && (
            <div className="flex min-w-0 max-w-full p-3 py-1 rounded-xl border border-[#000000CC] dark:border-[#454545] gap-4 items-center text-[#000000B2] dark:text-[rgba(255,255,255,0.7)]">
              <div className="size-[24px]">
                <LayoutGrid size={24} strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-normal text-sm truncate">Category</p>
                <p
                  className="font-medium leading-1 text-lg text-black dark:text-[#f5f5f5] capitalize line-clamp-1 truncate "
                  title={course.courseCategory
                    .map((c: any) => c.name)
                    .join(", ")}
                >
                  {course.courseCategory.map((c: any) => c.name).join(", ")}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {course?.skillsGained?.length > 0 && (
        <section className="md-1:w-full md-1:p-0">
          <h2 className="text-lg sm:text-[22px] font-semibold mt-8">
            Skills You&apos;ll Gain
          </h2>
          <ul className="flex flex-wrap gap-2 mt-3">
            {course.skillsGained.map((skill: string, i: number) => (
              <li
                key={i}
                className="text-sm sm:text-base font-normal text-[#757575] dark:text-[rgba(255,255,255,0.6)] border border-[#9D9D9D] dark:border-[#454545] rounded-full px-3 py-1"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>
      )}

      {course?.requirement && (
        <section className="md-1:w-full md-1:p-0">
          <h2 className="text-lg sm:text-[22px] font-semibold mt-8">
            Requirements
          </h2>
          {requirements.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {requirements.map((item, i) => (
                <li
                  key={i}
                  className=" text-sm sm:text-base font-normal text-[#757575] dark:text-[rgba(255,255,255,0.6)]"
                >
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {author?._id && (
        <section className="md-1:w-full md-1:p-0">
          <h2 className="text-lg sm:text-[22px] font-semibold mt-8">Author</h2>
          <Link
            href={`/courses/authors/${author.slug || author._id}`}
            className="flex items-center gap-3 mt-3 w-fit group"
          >
            {author.image && (
              // Decorative: the author's name is right next to it, so an empty
              // alt avoids the name being read/indexed twice in the link text.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={author.image}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover border border-[#9D9D9D] dark:border-[#454545]"
              />
            )}
            <div className="flex flex-col">
              <span className="font-medium group-hover:underline">
                {author.name}
              </span>
              {authorRole && (
                <span className="text-sm text-[#757575] dark:text-[rgba(255,255,255,0.6)]">
                  {authorRole}
                </span>
              )}
            </div>
          </Link>
        </section>
      )}
    </section>
  );
};

export default CourseDetails;
