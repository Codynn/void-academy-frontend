import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import CourseMenuBar from "@/components/courses/CourseMenuBar";
import SideBarProvider from "@/components/CoursesEditorToHtml/contextProvider/SideBarProvider";
import { semi_poppins } from "@/lib/fonts";
import clsx from "clsx";
import { Suspense } from "react";
import type { Metadata } from "next";

const TITLE = "Interactive Coding Courses";
const DESCRIPTION =
  "Learn to code with interactive courses. Bite-sized lessons, quizzes, and a built-in code runner.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
};

const SidebarLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      <main className="max-w-[1280px] w-full px-4 md:px-8 pb-10 mx-auto">
        <div className="fixed w-full min-h-screen inset-0 bg-white dark:bg-[#141414] z-[-100]" />

        <h1
          className={clsx(
            "text-5xl md:text-[4.95rem] tracking-tight md:pl-3.5 leading-none mt-6 md:mt-10 mb-4 md:mb-[56px] dark:text-[#f5f5f5]",
            semi_poppins.className,
          )}
        >
          Courses
        </h1>

        <SideBarProvider>
          <div>
            <Suspense
              fallback={
                <div className="h-20 bg-gray-100 dark:bg-[#262626] animate-pulse rounded-md" />
              }
            >
              <CourseMenuBar />
            </Suspense>
          </div>

          <div className="flex flex-col w-full min-h-[50vh]">{children}</div>
        </SideBarProvider>
      </main>
      <Footer />
    </>
  );
};

export default SidebarLayout;
