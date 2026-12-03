import Image from "next/image";
import Link from "next/link";

import symbolLogo from "./symbolLogo.png";

import codynn from "./white-codynn.svg";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram, FaTiktok } from "react-icons/fa";

type FooterLink = { title: string; url: string };

import axios from "axios";
import { FaYoutube } from "react-icons/fa6";
import { poppins } from "../lib/fonts";

export default async function Footer() {
  let compilerLinks: FooterLink[] = [];
  let courseLinks: FooterLink[] = [];
  let trendingCourseLinks: FooterLink[] = [];
  let trendingChallengeLinks: FooterLink[] = [];

  try {
    const response2 = await axios.get(
      `${process.env.NEXT_PUBLIC_PROD_BASE_URL}/analytics/contentLanguageDistribution/course`,
    );

    const trendingCourses = await axios.get(
      `${process.env.NEXT_PUBLIC_PROD_BASE_URL}/trendingCourses?limit=10`,
    );
    const trendingChallenges = await axios.get(
      `${process.env.NEXT_PUBLIC_PROD_BASE_URL}/challengeBundle/mostEnrolled?limit=10`,
    );

    trendingCourseLinks = (trendingCourses?.data?.data?.trendingCourses ?? [])
      .filter((c: any) => c?.slug && c?.courseName)
      .map((c: any) => ({
        title: c.courseName,
        url: `/courses/${c.slug}`,
      }));

    trendingChallengeLinks = (trendingChallenges?.data?.bundles ?? [])
      .filter((b: any) => b?.slug && b?.name)
      .map((b: any) => ({
        title: b.name,
        url: `/challenges/${b.slug}`,
      }));

    const data = response2?.data?.data;

    const languages = Object.keys(data)
      .filter((key) => key !== "no language")
      .slice(0, 15)
      .sort((a, b) => a.localeCompare(b));

    compilerLinks = languages.map((language) => ({
      title: `${language} Compiler`,
      url: `/compiler/languages/${encodeURIComponent(language.toLowerCase())}`,
    }));

    courseLinks = languages.map((language) => ({
      title: language,
      url: `/courses?language=${encodeURIComponent(language)}`,
    }));
  } catch (error) {
    console.error("Error fetching languages:", error);
  }

  const footerData: {
    [section: string]: { title: string; url: string }[];
  } = {
    COURSES: courseLinks,
    CHALLENGES: [
      {
        title: "C ++ Challenges",
        url: "/challenges/bundles?language=c-plus-plus",
      },
      { title: "Java Challenges", url: "/challenges/bundles?language=java" },
      {
        title: "JavaScript Challenges",
        url: "/challenges/bundles?language=javascript",
      },
      {
        title: "Kotlin Challenges",
        url: "/challenges/bundles?language=kotlin",
      },
      { title: "Lua Challenges", url: "/challenges/bundles?language=lua" },
      {
        title: "Python Challenges",
        url: "/challenges/bundles?language=python",
      },
      { title: "Rust Challenges", url: "/challenges/bundles?language=rust" },
      { title: "Swift Challenges", url: "/challenges/bundles?language=swift" },
    ],
    // COMPILER: compilerLinks,
    RESOURCES: [
      { title: "Algorithms", url: "/resources/algorithms" },
      { title: "Blogs", url: "/blogs" },
      { title: "CodynnLabs", url: "/labs" },
      { title: "Data Structures", url: "/resources/data-structures" },
      { title: "Documentation", url: "/documentation" },
      { title: "Games", url: "/resources/games" },
      { title: "Interview Questions", url: "/resources/interview-questions" },
      { title: "Questions", url: "/resources/questions" },
      { title: "Scripts", url: "/resources/scripts" },
      { title: "Videos", url: "/resources/videos" },
    ],
    COMPANY: [
      { title: "About Us", url: "/about" },
      { title: "Careers", url: "/career" },
      { title: "Codynn Academy", url: "/academy" },
      { title: "Codynn Launch Pad", url: "/launchpad" },
      {
        title: "Challenges VS Extension",
        url: "vscode://Codynn.codynn-challenges",
      },
      { title: "Contact Us", url: "/contact" },
    ],
  };

  const hasTrending =
    trendingCourseLinks.length > 0 || trendingChallengeLinks.length > 0;

  return (
    <footer
      className={`bg-[#272727] w-full overflow-hidden text-[12px] sm:text-base ${poppins.className}`}
    >
      <nav className="text-white pt-10">
        <div className="max-w-[1280px] w-full mx-auto px-4 md:px-8">
          <div className="pb-10 grid grid-cols-2 md:flex md:justify-between gap-8">
            {Object.entries(footerData).map(([section, items]) => (
              <div key={section}>
                <span className="text-lg font-semibold mb-4">{section}</span>
                <ul
                  className={`text-sm text-gray-300 ${
                    section === "COURSES"
                      ? "grid grid-cols-1 md:grid-cols-2 gap-x-28 gap-y-2"
                      : "space-y-2"
                  }`}
                >
                  {items.map(({ title, url }) => (
                    <li key={title}>
                      <a href={url} rel={url.includes("?") ? "nofollow" : undefined}>
                        <span className="hover:underline cursor-pointer capitalize">
                          {title}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {/* ── Row 1: Popular Courses & Challenges ── */}
          {hasTrending && (
            <div className="pb-8 mb-8 border-b border-white/20 dark:border-[#454545]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {trendingCourseLinks.length > 0 && (
                  <div>
                    <span className="text-lg font-semibold mb-4">
                      POPULAR COURSES
                    </span>
                    <ul className="grid grid-cols-1 gap-x-12 gap-y-2 text-sm text-gray-300">
                      {trendingCourseLinks.map(({ title, url }) => (
                        <li key={url}>
                          <a href={url} rel={url.includes("?") ? "nofollow" : undefined}>
                            <span className="hover:underline cursor-pointer text-nowrap truncate">
                              {title}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {trendingChallengeLinks.length > 0 && (
                  <div>
                    <span className="text-lg font-semibold mb-4">
                      POPULAR CHALLENGES
                    </span>
                    <ul className="grid grid-cols-1 gap-x-12 gap-y-2 text-sm text-gray-300">
                      {trendingChallengeLinks.map(({ title, url }) => (
                        <li key={url}>
                          <a href={url} rel={url.includes("?") ? "nofollow" : undefined}>
                            <span className="hover:underline cursor-pointer text-nowrap truncate">
                              {title}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="flex items-center border-[1px] border-r-0 border-l-0 border-b-0 border-white/50 dark:border-[#454545]">
        <div className="flex items-center justify-between max-w-[1280px] mx-auto h-full w-full px-4 md:px-8 py-8">
          <div className="self-center relative min-w-[60px] pr-4 sm:pr-0 h-full flex justify-center w-[10%] sm:w-[20%]">
            <Image
              src={symbolLogo}
              className="sm:w-[5.2rem] sm:h-20 w-12 h-10"
              alt="Logo"
            />
            <span className="absolute -top-[83px] sm:-top-[55px] right-0 w-[1px] h-[220px] sm:h-[202px] bg-white/50" />
          </div>
          <div className="relative flex items-start mt-4">
            <Image
              className="w-[240px] sm:w-[510px]"
              src={codynn}
              alt="Codynn"
            />
          </div>
          <div></div>
        </div>
      </div>

      <div className="flex my-10 justify-between">
        <div className="w-[21vw] border-[1px] opacity-50 h-[1px] translate-y-3 border-white dark:border-[#454545]"></div>
        <p className="text-white space-x-2 min-w-max flex text-center text-[14px]">
          <span>A Product of VOID NEPAL</span>
          <span> © Codynn {new Date().getFullYear()}</span>
        </p>
        <div className="w-[38vw] opacity-50 border-[1px] h-[1px] translate-y-3 border-white dark:border-[#454545]"></div>
        <div className="flex gap-3 items-center">
          <Link
            title="LinkedIn"
            href="https://www.linkedin.com/company/codynn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="text-white" size={24} />
          </Link>
          <Link
            title="Facebook"
            href="https://www.facebook.com/profile.php?id=61560707515175"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookSquare className="text-white" size={24} />
          </Link>
          <Link
            title="Instagram"
            href="https://www.instagram.com/codynn_"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="text-white" size={24} />
          </Link>
          <Link
            title="Youtube"
            href="https://www.youtube.com/@codynn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaYoutube className="text-white" size={24} />
          </Link>
          <Link
            title="TikTok"
            href="https://www.tiktok.com/@codynn0"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTiktok className="text-white" size={24} />
          </Link>
        </div>
        <div className="w-[11.5vw] opacity-50 border-[1px] h-[1px] translate-y-3 border-white dark:border-[#454545]"></div>
      </div>
    </footer>
  );
}
