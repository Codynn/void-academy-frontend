import { Suspense } from "react";
import { ChapterSideBar } from "../components/ChapterSideBar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex">
      <ChapterSideBar />
      <div className="flex-grow h-screen w-full transition-all duration-150">
        <Suspense fallback={<div>...Loading</div>}>{children}</Suspense>
      </div>
    </main>
  );
}
