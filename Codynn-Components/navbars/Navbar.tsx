"use client";

import { normal_poppins, poppins } from "../lib/fonts";
import React, { Suspense, useEffect, useState } from "react";

import codynn from "./assets/codynnLogo.svg";
import codynnDark from "./assets/codynnLogo-dark.svg";
import Image from "next/image";
import { DomainUrl } from "../constants/DomainUrl";
import Link from "next/link";
import ProfileIcon from "../profile/ProfileIcon";
import Button from "../utils/Button";
import { useRouter, useSearchParams } from "next/navigation";

import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross2 } from "react-icons/rx";
import toast from "react-hot-toast";

import nepalFlag from "./assets/nepalFlag.svg";
import { useUserContext } from "../contexts/UserDataProvider";
import clsx from "clsx";

import {
  Archive,
  BookText,
  Briefcase,
  ChevronDown,
  GraduationCap,
  MessageSquareCode,
  School,
  Search,
  Shirt,
} from "lucide-react";
import { cn } from "../lib/utils";

import { FaCode } from "react-icons/fa6";
import { ImLab } from "react-icons/im";

import { FaHome } from "react-icons/fa";
import { RiBook2Fill } from "react-icons/ri";

import coin from "./assets/codynn_coin.png";
import SearchDropdown from "./SearchDropdown";
import MoreDropdown from "./MoreDropdown";
import { exploreUrl } from "../services/searchResources";
import { BsFunnelFill } from "react-icons/bs";

const Navbar = () => {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Enter in the search box opens the full results page. It lives in another
  // Next app, so this is a hard navigation rather than a router.push.
  const goToExploreResults = () => {
    if (!searchQuery.trim()) return;
    setIsSearchModalOpen(false);
    window.location.href = exploreUrl(searchQuery);
  };

  // Fix 1: collapsible sidebar sections, closed by default
  const [showShowcase, setShowShowcase] = useState(false);

  const { userData, hintUser, status, logout } = useUserContext();
  const isUserLoading = status === "loading";
  // While the profile request is in flight, hintUser (last known user) keeps
  // the navbar in its logged-in state; afterwards it is always null.
  const navUser = userData ?? hintUser;

  const [pathname, setPathname] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handlePopState = () => {
        // Deferred: history.pushState/replaceState are monkey-patched below
        // to call this synchronously, and Next.js's router can itself call
        // replaceState from inside a useInsertionEffect during navigation
        // (e.g. router.replace) — setState synchronously in that call stack
        // trips React's "useInsertionEffect must not schedule updates"
        // invariant. queueMicrotask moves it just outside that stack.
        queueMicrotask(() => setPathname(window.location.pathname));
      };

      handlePopState();

      const originalPushState = history.pushState;
      history.pushState = function (...args) {
        originalPushState.apply(this, args);
        handlePopState();
      };

      const originalReplaceState = history.replaceState;
      history.replaceState = function (...args) {
        originalReplaceState.apply(this, args);
        handlePopState();
      };

      window.addEventListener("popstate", handlePopState);

      return () => {
        window.removeEventListener("popstate", handlePopState);
        history.pushState = originalPushState;
        history.replaceState = originalReplaceState;
      };
    }
  }, []);

  useEffect(() => {
    if (isSearchModalOpen || isMoreOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [isSearchModalOpen, isMoreOpen]);

  // Close search dropdown and more dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const searchContainer = document.getElementById("search-container");
      if (searchContainer && !searchContainer.contains(e.target as Node)) {
        setIsSearchModalOpen(false);
      }

      const moreContainer = document.getElementById("more-container");
      const moreDropdown = document.getElementById("more-dropdown-content");

      const clickedOutsideButton =
        moreContainer && !moreContainer.contains(e.target as Node);
      const clickedOutsideDropdown = moreDropdown
        ? !moreDropdown.contains(e.target as Node)
        : true;

      if (clickedOutsideButton && clickedOutsideDropdown) {
        setIsMoreOpen(false);
      }
    };

    if (isSearchModalOpen || isMoreOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isSearchModalOpen, isMoreOpen]);

  const searchParams = useSearchParams();

  const router = useRouter();

  const [welcomeModalLang, setWelcomeModalLang] = useState<string | null>(null);

  useEffect(() => {
    const welcomeLang = searchParams.get("welcome");
    if (welcomeLang) {
      setWelcomeModalLang(welcomeLang);
      const url = new URL(window.location.href);
      url.searchParams.delete("welcome");
      window.history.replaceState({}, "", url.toString());
    }
  }, [searchParams]);

  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/login");
    window.location.reload();
    toast.success("Logged out successfully");
  };

  if (searchParams.get("nav") === "hide") return;

  return (
    <>
      <header className="fixed w-full z-[40] top-0 bg-white dark:bg-[#141414] dark:text-[#f0f0f0]">
        <nav
          className={`${normal_poppins.className} mb-3  rounded-full pt-4  px-0 pr-7 py-1 max-w-[1280px] w-full flex flex-row-reverse sm:flex-row  justify-between gap-x-10 items-center  mx-auto`}
        >
          {navUser ? (
            <ProfileIcon userData={navUser} size={36} className="sm:hidden" />
          ) : !isUserLoading ? (
            <div className="sm:hidden">
              <Link
                href={`${DomainUrl}/login`}
                onClick={() => {
                  localStorage.setItem("redirect", window.location.href);
                }}
              >
                <Button
                  className="h-[39px] w-[97px] text-[15px] rounded-full bg-transparent text-black border-black duration-0 hover:bg-black hover:text-white  border py-0 dark:text-[#f0f0f0] dark:border-[rgba(255,255,255,0.5)] dark:hover:bg-[#454545]"
                  text="LOGIN"
                />
              </Link>
            </div>
          ) : null}

          {/* No per-route (/labs) overrides here, so the breakpoints behave
              identically in every repo that uses this shared navbar. */}
          <div className="flex flex-1 items-center justify-start gap-x-8 text-[18px]">
            <Link href={`${DomainUrl}`} className="hidden sm:block">
              <Image
                src={codynn}
                alt="cOdynn"
                className="w-[32px] dark:hidden"
              />
              <Image
                src={codynnDark}
                alt="cOdynn"
                className="w-[32px] hidden dark:block"
              />
            </Link>
            <a
              className={clsx(
                `sm-1:hidden text-base font-normal hover:font-semibold`,
                {
                  "font-semibold": pathname.startsWith("/courses"),
                },
              )}
              href={`${DomainUrl}/courses`}
            >
              Courses
            </a>

            {/* Challenges: one link to the root page (individual + bundle challenges). */}
            <a
              className={clsx(
                `sm-1:hidden text-base font-normal hover:font-semibold`,
                {
                  "font-semibold": pathname.startsWith("/challenges"),
                },
              )}
              href={`${DomainUrl}/challenges`}
            >
              Challenges
            </a>

            {/* Showcase dropdown — hover gap fixed with invisible bridge div */}
            {/* <div className="group relative sm-1:hidden">
              <button
                type="button"
                className={clsx(
                  "flex items-center gap-1 text-base font-normal hover:font-semibold",
                  {
                    "font-semibold":
                      pathname.startsWith("/labs") ||
                      pathname.startsWith("/labs/snippets"),
                  },
                )}
                aria-haspopup="menu"
              >
                Showcase
              </button>
              <div className="absolute left-0 top-full h-3 w-full" />
              <div
                className={`${poppins.className} absolute left-0 top-full mt-3 hidden w-[220px] flex-col gap-2 rounded-[20px] border bg-white dark:bg-[#1f1f1f] dark:border-[#454545] p-3 text-black dark:text-[#f0f0f0] shadow-lg group-hover:flex group-focus-within:flex`}
              >
                <Link
                  className={clsx(
                    "group flex items-start gap-2 hover:font-semibold",
                    {
                      "font-semibold":
                        pathname.startsWith("/labs") &&
                        !pathname.startsWith("/labs/snippets"),
                    },
                  )}
                  href={`${DomainUrl}/labs`}
                >
                  <BsFunnelFill size={18} className="mt-1 flex-shrink-0" />
                  CodynnLabs
                </Link>
                <Link
                  className={clsx(
                    "group flex items-start gap-2 hover:font-semibold",
                    {
                      "font-semibold": pathname.startsWith("/labs/snippets"),
                    },
                  )}
                  href={`${DomainUrl}/labs/snippets`}
                >
                  <MessageSquareCode size={18} className="mt-1 flex-shrink-0" />
                  Codynn Snippets
                </Link>
              </div>
            </div> */}

            {/* <Link
              className={clsx(
                `sm-1:hidden text-base flex items-center gap-2 font-normal hover:font-semibold`,
                {
                  "font-semibold": pathname.startsWith("/compiler"),
                },
              )}
              href={`${DomainUrl}/compiler`}
            >
              Compiler
            </Link> */}
            <div className="group relative" id="more-container">
              <button
                type="button"
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className="flex gap-1 group hover:cursor-pointer items-center text-base font-normal hover:font-semibold sm-1:hidden"
              >
                More{" "}
                <ChevronDown
                  className={cn(
                    "hover:font-semibold transition-transform duration-200",
                    isMoreOpen && "rotate-180",
                  )}
                  size={18}
                />
              </button>
            </div>
          </div>

          {/* Fix 4: search hidden on mobile (sm-1:hidden) */}
          <div
            className="relative sm-1:hidden flex flex-1 items-center justify-center"
            id="search-container"
          >
            <div className="flex items-center w-[350px] overflow-hidden rounded-full border border-gray-300 dark:border-[rgba(255,255,255,0.5)] bg-white dark:bg-[#141414] pl-4 pr-1 py-1 transition-all duration-300 focus-within:border-black">
              <input
                type="text"
                placeholder="Any Courses In Your Mind?"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchModalOpen(true);
                }}
                onFocus={() => setIsSearchModalOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    goToExploreResults();
                  }
                }}
                className="flex-1 min-w-0 bg-transparent focus:outline-none text-sm placeholder-gray-400 dark:text-[#f0f0f0] dark:placeholder-[rgba(255,255,255,0.65)]"
              />
              <button
                onClick={() =>
                  searchQuery.trim()
                    ? goToExploreResults()
                    : setIsSearchModalOpen(true)
                }
                className="flex-shrink-0 bg-black dark:bg-[#f0f0f0] text-white dark:text-[#141414] p-2 rounded-full hover:bg-gray-800 dark:hover:bg-white transition-colors cursor-pointer ml-2"
                aria-label="Search"
              >
                <Search size={16} />
              </button>
            </div>
            <SearchDropdown
              isOpen={isSearchModalOpen}
              onClose={() => setIsSearchModalOpen(false)}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>

          {/* Hamburger: shown at the sm-1 breakpoint and below, same everywhere */}
          <div className="hidden sm-1:flex">
            <RxHamburgerMenu
              className="mr-2"
              onClick={() => setShowMenu((prev) => !prev)}
              size={30}
            />
            <Link href={`${DomainUrl}`} className=" sm:hidden">
              <>
                <Image
                  src={codynn}
                  alt="cOdynn"
                  className="w-[32px] dark:hidden"
                />
                <Image
                  src={codynnDark}
                  alt="cOdynn"
                  className="w-[32px] hidden dark:block"
                />
              </>
            </Link>
          </div>

          {/* Mobile sidebar/drawer */}
          <div
            style={{
              boxShadow: "0px 4px 5px 5px rgba(0, 0, 0, 0.2)",
            }}
            className={`${
              normal_poppins.className
            } fixed z-[40] flex flex-col p-4 items-start transition-transform duration-300 bg-white top-0 left-0 h-screen overflow-y-auto dark:bg-[#1f1f1f] ${
              showMenu
                ? "w-[250px] text-2xl translate-x-0"
                : "w-0 text-[0px] -translate-x-[600%]"
            }`}
          >
            {/* Fix 3: logo + close button row, aligned items-start */}
            <div className="flex w-full items-start justify-between mb-6">
              <>
                <Image
                  src={codynn}
                  alt="cOdynn"
                  className="w-[32px] dark:hidden"
                />
                <Image
                  src={codynnDark}
                  alt="cOdynn"
                  className="w-[32px] hidden dark:block"
                />
              </>
              <RxCross2
                onClick={() => setShowMenu((prev) => !prev)}
                size={30}
                className="cursor-pointer flex-shrink-0"
              />
            </div>

            {navUser && (
              <div className="flex gap-x-2 mb-4">
                <Link href={`${DomainUrl}/profile`}>
                  <ProfileIcon userData={navUser} size={50} action={false} />
                </Link>
                <div className="flex text-[16px] flex-col">
                  <div>
                    {navUser.first_name} {navUser.last_name}
                  </div>
                  <Link
                    href={`${DomainUrl}/leaderboards/allTime`}
                    className="flex gap-1 items-baseline"
                  >
                    <Image width={11} height={11} src={nepalFlag} alt="flag" />
                    <span className="text-[12px]">#rank </span>
                    <span className="text-[#FFB800] text-[12px]">
                      {userData?.rank || " N/A"}
                    </span>
                  </Link>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-5 text-[20px] w-full">
              <Link
                onClick={() => setShowMenu(false)}
                className={clsx(``, {
                  "font-bold": pathname === "/",
                })}
                href={`${DomainUrl}`}
              >
                Home
              </Link>
              <a
                className={clsx(``, {
                  "font-bold": pathname.startsWith("/courses"),
                })}
                href={`${DomainUrl}/courses`}
              >
                Courses
              </a>
              {/* <Link
                onClick={() => setShowMenu(false)}
                className={clsx(``, {
                  "font-bold": pathname.startsWith("/compiler"),
                })}
                href={`${DomainUrl}/compiler`}
              >
                Compiler
              </Link> */}

              <Link
                onClick={() => setShowMenu(false)}
                className={clsx(``, {
                  "font-bold": pathname.startsWith("/resources"),
                })}
                href={`${DomainUrl}/resources`}
              >
                Resources
              </Link>

              {/* Fix 1: Showcase — collapsed by default, toggled by chevron */}
              {/* <div className="flex flex-col gap-2">
                <button
                  className="flex items-center justify-between font-semibold text-left w-full"
                  onClick={() => setShowShowcase((prev) => !prev)}
                >
                  Showcase
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-200 ${showShowcase ? "rotate-180" : ""}`}
                  />
                </button>
                {showShowcase && (
                  <>
                    <Link
                      onClick={() => setShowMenu(false)}
                      className={clsx("ml-3 text-[18px]", {
                        "font-bold":
                          pathname.startsWith("/labs") &&
                          !pathname.startsWith("/labs/snippets"),
                      })}
                      href={`${DomainUrl}/labs`}
                    >
                      CodynnLabs
                    </Link>
                    <Link
                      onClick={() => setShowMenu(false)}
                      className={clsx("ml-3 text-[18px]", {
                        "font-bold": pathname.startsWith("/labs/snippets"),
                      })}
                      href={`${DomainUrl}/labs/snippets`}
                    >
                      Codynn Snippets
                    </Link>
                  </>
                )}
              </div> */}

              <a
                onClick={() => setShowMenu(false)}
                className={clsx(``, {
                  "font-bold": pathname.startsWith("/challenges"),
                })}
                href={`${DomainUrl}/challenges/bundles`}
              >
                Challenges
              </a>

              <a
                onClick={() => setShowMenu(false)}
                className={clsx(``, {
                  "font-bold": pathname.startsWith("/blogs"),
                })}
                href={`${DomainUrl}/blogs`}
              >
                Blogs
              </a>

              <a
                onClick={() => setShowMenu(false)}
                className={clsx(``, {
                  "font-bold": pathname.startsWith("/education"),
                })}
                href={`${DomainUrl}/education`}
              >
                Codynn Education
              </a>

              {/* Fix 2: full-width auth buttons */}
              {navUser ? (
                <Button
                  onClick={handleLogout}
                  className="h-[39px] bg-red-500 mt-6 w-full text-[15px] rounded-full"
                  text="LOGOUT"
                />
              ) : !isUserLoading ? (
                <Link
                  href={`${DomainUrl}/login`}
                  onClick={() => {
                    localStorage.setItem("redirect", window.location.href);
                  }}
                >
                  <Button
                    className="h-[39px] w-[97px] text-[15px] rounded-full bg-transparent text-black border-black duration-0 hover:bg-black hover:text-white  border py-0 dark:text-[#f0f0f0] dark:border-[rgba(255,255,255,0.5)] dark:hover:bg-[#454545]"
                    text="LOGIN"
                  />
                </Link>
              ) : null}
            </div>
          </div>

          {/* Right side: hidden at sm-1 and below (profile/login moves to the
              sm:hidden block at the start of the nav), same everywhere */}
          <div className="sm-1:hidden flex flex-1 justify-end items-center gap-4">
            {navUser ? (
              <div className="flex items-center gap-[15px]">
                {userData && (
                  <Link
                    href={`${DomainUrl}/coins`}
                    aria-label="Coins"
                    className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <Image src={coin} alt="coin" width={32} height={36} />
                    <span className="text-[18px] tracking-[-6%] font-medium text-black/40 dark:text-white/40">
                      {userData.coins || 0}
                    </span>
                  </Link>
                )}
                <ProfileIcon size={36} userData={navUser} />
              </div>
            ) : !isUserLoading ? (
              <div className="flex flex-row items-center justify-center gap-2">
                <Link
                  href={`${DomainUrl}/login`}
                  onClick={() => {
                    localStorage.setItem("redirect", window.location.href);
                  }}
                >
                  <Button
                    className="h-[39px] w-[97px] text-[15px] rounded-full bg-transparent text-black border-black duration-0 hover:bg-black hover:text-white  border py-0 dark:text-[#f0f0f0] dark:border-[rgba(255,255,255,0.5)] dark:hover:bg-[#454545]"
                    text="LOGIN"
                  />
                </Link>
                <Link href={`${DomainUrl}/signup`}>
                  <Button
                    className="h-[39px] w-[160px] text-nowrap dark:bg-[#454545] dark:text-[#f0f0f0] dark:rounded-[20px]"
                    text="Join For Free"
                  />
                </Link>
              </div>
            ) : null}
          </div>
        </nav>
        <div
          className={cn(
            "absolute top-[calc(100%)] left-1/2 -translate-x-1/2 w-full z-[50] transition-all duration-300 ease-in-out",
            isMoreOpen
              ? "translate-y-0 opacity-100 visible pointer-events-auto"
              : "-translate-y-4 opacity-0 invisible pointer-events-none",
          )}
          id="more-dropdown-content"
        >
          <MoreDropdown onClose={() => setIsMoreOpen(false)} />
        </div>
      </header>
      <div className="h-[85px] w-full invisible pointer-events-none"></div>

      <nav className="fixed flex items-center justify-evenly gap-9 px-8 pt-2  bottom-0 left-0 right-0 z-[40] bg-white dark:bg-[#141414] dark:text-[#f0f0f0] border-t border-gray-200 dark:border-[#454545] sm:hidden shadow-[0_-2px_5px_rgba(0,0,0,0.12)]">
        <Link
          href={`${DomainUrl}/`}
          className={clsx(
            "flex flex-col gap-1 items-center justify-center py-2  hover:text-black dark:hover:text-[#f5f5f5]",
            pathname === "/"
              ? "text-black font-semibold dark:text-[#f5f5f5]"
              : "text-black/75 dark:text-[rgba(255,255,255,0.8)]",
          )}
        >
          <FaHome size={24} />
          <span className="text-xs">Home</span>
        </Link>

        <Link
          href={`${DomainUrl}/courses`}
          className={clsx(
            "flex flex-col gap-1 items-center justify-center py-2  hover:text-black dark:hover:text-[#f5f5f5]",
            pathname.startsWith("/courses")
              ? "text-black font-semibold dark:text-[#f5f5f5]"
              : "text-black/75 dark:text-[rgba(255,255,255,0.8)]",
          )}
        >
          <RiBook2Fill size={24} />
          <span className="text-xs">Courses</span>
        </Link>

        {/* for challenge */}
        <Link
          href={`${DomainUrl}/challenges/bundles`}
          className={clsx(
            "flex flex-col gap-1 items-center justify-center py-2  hover:text-black dark:hover:text-[#f5f5f5]",
            pathname.startsWith("/challenges")
              ? "text-black font-semibold dark:text-[#f5f5f5]"
              : "text-black/75 dark:text-[rgba(255,255,255,0.8)]",
          )}
        >
          <FaCode size={24} />
          <span className="text-xs">Challenges</span>
        </Link>

        <Link
          href={`${DomainUrl}/labs`}
          className={clsx(
            "flex flex-col gap-1 items-center justify-center py-2  hover:text-black dark:hover:text-[#f5f5f5]",
            pathname.startsWith("/labs")
              ? "text-black font-semibold dark:text-[#f5f5f5]"
              : "text-black/75 dark:text-[rgba(255,255,255,0.8)]",
          )}
        >
          <ImLab size={22} />
          <span className="text-xs">Labs</span>
        </Link>
      </nav>

      {/* Welcome Modal Overlay */}
      {welcomeModalLang && (
        <div
          className={`${normal_poppins.className} fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm`}
        >
          <div className="relative w-[90%] max-w-md scale-100 rounded-3xl bg-white p-8 text-center shadow-2xl transition-all animate-in fade-in zoom-in duration-300 dark:bg-[#1f1f1f]">
            <button
              onClick={() => setWelcomeModalLang(null)}
              className="absolute right-5 top-5 text-gray-400 transition-colors hover:text-black dark:hover:text-[#f5f5f5]"
            >
              <RxCross2 size={24} />
            </button>
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full">
              <Image src={codynn} alt="codynn" className="w-[80px]" />
            </div>
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-[#f5f5f5]">
              Welcome to Codynn!
            </h2>
            <p className="mb-8 text-[16px] leading-relaxed text-gray-600 dark:text-[rgba(255,255,255,0.8)]">
              We&apos;re thrilled to have you here. Enjoy your journey learning{" "}
              <span className="font-semibold text-black dark:text-[#f5f5f5]">
                {welcomeModalLang}
              </span>
              !
            </p>
            <div onClick={() => setWelcomeModalLang(null)}>
              <Button
                className="w-full rounded-full bg-black py-6 text-[18px] font-medium text-white shadow-lg transition-transform hover:scale-[1.02]"
                text="Let's Go!"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const NavbarWithSuspense = () => {
  return (
    <Suspense
      fallback={
        <nav
          className={`z-[40] mb-3 px-8 h-[85px] max-w-[1280px] w-full flex flex-row-reverse sm:flex-row  justify-between gap-x-10 items-center pt-4 mx-auto`}
        >
          <Link href={`${DomainUrl}`} className="hidden sm:block">
            <Image src={codynn} alt="cOdynn" className="w-[32px] " />
          </Link>
        </nav>
      }
    >
      <Navbar />
    </Suspense>
  );
};

export default NavbarWithSuspense;
