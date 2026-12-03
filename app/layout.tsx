import "@/styles/globals.css";
import { Toaster } from "react-hot-toast";
import ReactQueryProvider from "@/contexts/ReactQueryProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Metadata } from "next";
import ThemeProvider from "@/lib/ThemeProvider";
import CoursesProvider from "@/components/CoursesEditorToHtml/contextProvider/EditorToHtmlProvider";
import { SectionProvider } from "@/contexts/SectionProvider";
import { ChapterStatsProvider } from "@/contexts/ChapterStatsProvider";

export const metadata: Metadata = {
  title: {
    default: "Void Academy — Interactive Coding Courses",
    template: "%s | Void Academy",
  },
  description: "Learn to code with interactive courses on Void Academy.",
  applicationName: "Void Academy",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <ReactQueryProvider>
            <CoursesProvider>
              <ChapterStatsProvider>
                <SectionProvider>
                  <TooltipProvider>{children}</TooltipProvider>
                </SectionProvider>
              </ChapterStatsProvider>
            </CoursesProvider>
            <Toaster />
          </ReactQueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
