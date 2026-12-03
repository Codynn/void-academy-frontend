import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-[#333] bg-white dark:bg-[#1a1a1a] py-8 mt-auto">
      <div className="max-w-[1280px] w-full mx-auto px-4 md:px-8 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>&copy; {new Date().getFullYear()} Void Academy. All rights reserved.</p>
      </div>
    </footer>
  );
}
