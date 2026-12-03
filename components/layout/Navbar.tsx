"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun, BookOpen } from "lucide-react";
import { poppins } from "@/lib/fonts";

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-[#333] bg-white/80 dark:bg-[#1a1a1a]/80 backdrop-blur-md">
      <div className="max-w-[1280px] w-full mx-auto px-4 md:px-8 flex items-center justify-between h-14">
        <Link href="/" className={`flex items-center gap-2 font-semibold text-lg ${poppins.className}`}>
          <BookOpen size={24} />
          <span>Void Academy</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/courses"
            className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
          >
            Courses
          </Link>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-[#333] transition-colors"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
