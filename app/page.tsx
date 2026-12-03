import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { poppins } from "@/lib/fonts";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-20">
        <h1 className={`text-5xl md:text-7xl font-bold tracking-tight text-center ${poppins.className}`}>
          Void Academy
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 text-center max-w-xl">
          Interactive coding courses with hands-on practice. Learn by doing.
        </p>
        <Link
          href="/courses"
          className="mt-8 px-8 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium hover:opacity-90 transition-opacity"
        >
          Browse Courses
        </Link>
      </main>
      <Footer />
    </>
  );
}
