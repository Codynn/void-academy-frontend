import React, { useEffect, useState } from "react";

import AceEditor from "react-ace";

import "ace-builds/src-noconflict/mode-c_cpp";
import "ace-builds/src-noconflict/mode-csharp";
import "ace-builds/src-noconflict/mode-elixir";
import "ace-builds/src-noconflict/mode-erlang";
import "ace-builds/src-noconflict/mode-haskell";
import "ace-builds/src-noconflict/mode-java";
import "ace-builds/src-noconflict/mode-javascript";
import "ace-builds/src-noconflict/mode-css";
import "ace-builds/src-noconflict/mode-php";
import "ace-builds/src-noconflict/mode-python";
import "ace-builds/src-noconflict/mode-ruby";
import "ace-builds/src-noconflict/mode-rust";
import "ace-builds/src-noconflict/mode-r";
import "ace-builds/src-noconflict/mode-scala";
import "ace-builds/src-noconflict/mode-clojure";
import "ace-builds/src-noconflict/mode-golang";
import "ace-builds/src-noconflict/mode-lua";
import "ace-builds/src-noconflict/mode-dart";
import { normal_poppins } from "@/lib/fonts";
import "ace-builds/src-noconflict/mode-html";
import "ace-builds/src-noconflict/mode-php";
import "ace-builds/src-noconflict/snippets/html";
import "ace-builds/src-noconflict/snippets/css";

import "ace-builds/src-noconflict/theme-github";
import "ace-builds/src-noconflict/theme-tomorrow_night";
import { useTheme } from "next-themes";
import "ace-builds/src-noconflict/ext-language_tools";

import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useParams } from "next/navigation";
import ChapterLessonDropdown from "@/components/CoursesEditorToHtml/utils/ChapterLessonDropdown";

export function HTMLTryYourself({ data }: { data: any }) {
  const params = useParams();
  const IDs = (params?.IDs as string[] | undefined) ?? [];
  const [courseId, lessonId, chapterId] = IDs;
  const showCourseNav = Boolean(courseId && lessonId && chapterId);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [currentMode, setCurrentMode] = useState<string>("html");
  const [srcCodes, setSrcCodes] = useState({
    html: "",
    css: "",
    javascript: "",
  });
  const fallbackChapterLabel = data?.chapterLabel ?? "CH1 - Introduction";
  const fallbackLessonLabel = data?.lessonLabel ?? "LS 2 - Variables";

  useEffect(() => {
    setSrcCodes({
      html: data?.defaultCodeHtml || "",
      css: data?.defaultCodeCss || "",
      javascript: data?.defaultCodeJs || "",
    });
  }, [data]);
  const createIframeContent = () => {
    const { html = "", css = "", javascript = "" } = srcCodes;
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <style>${css}</style>
      </head>
      <body>
        ${html}
        <script>${javascript}</script>
      </body>
      </html>
    `;
  };
  const iframeContent = createIframeContent();

  useEffect(() => {
    const iframe = document.getElementById(
      "output-iframe"
    ) as HTMLIFrameElement;
    if (iframe) {
      iframe.srcdoc = iframeContent;
    }
  }, [iframeContent]);

  const handleRun = () => {
    const iframe = document.getElementById(
      "output-iframe"
    ) as HTMLIFrameElement;
    if (iframe) {
      iframe.srcdoc = iframeContent;
    }
  };

  return (
    <div className={`w-full flex flex-col gap-4 ${normal_poppins.className}`}>
      <div className="w-full overflow-hidden rounded-xl border border-black dark:border-[#f5f5f5] bg-white dark:bg-[#1f1f1f] flex flex-col">
        <div className="flex items-center justify-between border-b border-black dark:border-[#f5f5f5] bg-[#f3f3f3] px-3 py-2 dark:bg-[#262626]">
          <div className="flex items-center gap-2">
            {showCourseNav ? (
              <ChapterLessonDropdown
                courseId={courseId}
                lessonId={lessonId}
                chapterId={chapterId}
              />
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white dark:bg-[#1f1f1f] border border-gray-300 dark:border-[#454545] text-xs font-medium text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:border-gray-400 transition-colors dark:hover:border-[#454545]"
                >
                  <span className="max-w-[180px] truncate">
                    {fallbackChapterLabel}
                  </span>
                  <ChevronDown size={14} />
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white dark:bg-[#1f1f1f] border border-gray-300 dark:border-[#454545] text-xs font-medium text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:border-gray-400 transition-colors dark:hover:border-[#454545]"
                >
                  <span className="max-w-[160px] truncate">
                    {fallbackLessonLabel}
                  </span>
                  <ChevronDown size={14} />
                </button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous"
              className="h-8 w-8 rounded-full border border-gray-400 bg-white dark:bg-[#1f1f1f] text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:border-gray-600 transition-colors flex items-center justify-center dark:border-[#454545] dark:hover:border-[#454545]"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              aria-label="Next"
              className="h-8 w-8 rounded-full border border-gray-400 bg-white dark:bg-[#1f1f1f] text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:border-gray-600 transition-colors flex items-center justify-center dark:border-[#454545] dark:hover:border-[#454545]"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 border-b border-black dark:border-[#f5f5f5] bg-white dark:bg-[#1f1f1f] px-3 py-2">
          {["html", "css", "javascript"].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setCurrentMode(mode)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                currentMode === mode
                  ? "bg-black dark:bg-[#454545] text-white"
                  : "text-gray-600 dark:text-[rgba(255,255,255,0.6)] hover:text-black hover:bg-gray-100 dark:hover:bg-white/5"
              }`}
            >
              {mode === "javascript" ? "JS" : mode.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="h-[420px] min-h-[320px] border-b border-black dark:border-[#f5f5f5]">
          <AceEditor
            height="100%"
            width="100%"
            placeholder="write your code here"
            value={
              currentMode === "html"
                ? srcCodes.html
                : currentMode === "css"
                  ? srcCodes.css
                  : currentMode === "javascript"
                    ? srcCodes.javascript
                    : srcCodes.html
            }
            fontSize={14}
            style={{
              backgroundColor: isDark ? "#1f1f1f" : "#ffffff",
              color: isDark ? "#f0f0f0" : "#111111",
              zIndex: 1,
            }}
            onChange={(value) =>
              setSrcCodes({ ...srcCodes, [currentMode]: value })
            }
            mode={currentMode}
            theme={isDark ? "tomorrow_night" : "github"}
            wrapEnabled={true}
            editorProps={{ $blockScrolling: true }}
            enableBasicAutocompletion={true}
            highlightActiveLine={true}
            showPrintMargin={false}
            setOptions={{
              enableBasicAutocompletion: true,
              enableLiveAutocompletion: true,
              enableSnippets: true,
              showLineNumbers: true,
              tabSize: 3,
            }}
          ></AceEditor>
        </div>

        <div className="w-full flex gap-3 items-center px-3 py-3 bg-white dark:bg-[#1f1f1f]">
          <button
            type="button"
            onClick={handleRun}
            className="rounded-md px-6 w-fit text-[14px] bg-black dark:bg-[#454545] text-white py-2 transition-all duration-300 border border-black dark:border-[#f5f5f5] hover:bg-gray-800 dark:hover:bg-[#525252]"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={handleRun}
            className="rounded-md px-6 w-fit text-[14px] border border-black dark:border-[#f5f5f5] text-black dark:text-[#f5f5f5] py-2 transition-all duration-300 hover:bg-gray-100 dark:hover:bg-white/5"
          >
            Run
          </button>
          <button
            type="button"
            className="rounded-md px-6 w-fit text-[14px] border border-black dark:border-[#f5f5f5] text-black dark:text-[#f5f5f5] py-2 transition-all duration-300 hover:bg-gray-100 dark:hover:bg-white/5 flex items-center gap-2"
          >
            <span className="h-4 w-4 rounded-full border border-black dark:border-[#f5f5f5] text-[10px] flex items-center justify-center">
              ?
            </span>
            Answer
          </button>
        </div>
      </div>

      <div className="w-full overflow-hidden rounded-xl border border-black dark:border-[#f5f5f5] bg-white dark:bg-[#1f1f1f] flex flex-col">
        <div className="flex items-center border-b border-black dark:border-[#f5f5f5] bg-[#f3f3f3] px-3 py-2 text-sm font-semibold text-gray-700 dark:text-[rgba(255,255,255,0.7)] dark:bg-[#262626]">
          Output
        </div>
        <div className="h-56">
          <iframe
            id="output-iframe"
            title="Try yourself output"
            className="w-full h-full bg-white dark:bg-[#1f1f1f]"
            frameBorder="0"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

// <TabsContent value="html">
// </TabsContent>
// <TabsContent value="css">asdf11</TabsContent>
// <TabsContent value="javascript">asdf11</TabsContent>
