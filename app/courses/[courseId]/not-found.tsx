import Link from "next/link";

export default function CourseNotFound() {
  return (
    <main className="flex flex-col items-center justify-center gap-3 py-16">
      <h1 className="text-xl font-medium">Course not found</h1>
      <p className="text-gray-500 dark:text-[rgba(255,255,255,0.6)]">
        The course you are looking for does not exist or has been removed.
      </p>
      <Link href="/" className="text-sm underline">
        Browse all courses
      </Link>
    </main>
  );
}
