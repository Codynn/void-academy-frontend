import { useEffect, useState } from "react";
import { normal_poppins, thin_poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { Play } from "lucide-react";
import {
  useInteractiveRun,
  InteractiveConsole,
} from "../utils/InteractiveConsole";
import CodeEditor from "@/components/shared/CodeEditor";

export function TryItYourself({ data, showSecondaryActions = true }: any) {
  const [code, setCode] = useState<string>();
  const session = useInteractiveRun();
  const [showOutput, setShowOutput] = useState(false);

  useEffect(() => {
    data?.defaultCode && setCode(data?.defaultCode);
  }, [data?.defaultCode]);

  const handleEditorChange = (val: string) => {
    setCode(val);
  };

  const handleRun = (code: string) => {
    setShowOutput(true);
    if (!code) return;
    session.run(code, data.language || "c");
  };

  return (
    <div className="w-full my-8 mt-0 flex flex-col gap-4">
      <div className="w-full border border-black/50 overflow-hidden flex flex-col bg-white dark:bg-[#1f1f1f] dark:border-[#454545]">
        <div
          className={`border-b border-black dark:border-[#f5f5f5] transition-all duration-300 ${
            showOutput
              ? "h-[45vh] min-h-[320px] max-h-[640px]"
              : "h-[75vh] min-h-[500px]"
          }`}
        >
          <CodeEditor
            code={code ?? ""}
            onChange={handleEditorChange}
            languageType={data?.language}
            theme="light"
            fontSize={15}
            placeholder="write your code here"
            className="h-full w-full"
          />
        </div>
      </div>
      <div className="w-full flex gap-3 items-center flex-shrink-0 bg-white dark:bg-[#1f1f1f]">
        <button
          onClick={() => code && handleRun(code)}
          className={`rounded-sm px-3 w-fit text-[12px] bg-black dark:bg-[#454545] text-white py-1 transition-all duration-300 border border-black dark:border-[#f5f5f5] hover:bg-gray-800 dark:hover:bg-[#525252] flex items-center gap-2 ${normal_poppins.className}`}
        >
          <Play size={12} />
          Run
        </button>
        {showSecondaryActions && (
          <>
            <button
              onClick={() => code && handleRun(code)}
              className={`rounded-md px-6 w-fit text-[14px] bg-black dark:bg-[#454545] text-white py-2 transition-all duration-300 border border-black dark:border-[#f5f5f5] hover:bg-gray-800 dark:hover:bg-[#525252] flex items-center gap-2 ${normal_poppins.className}`}
            >
              Submit
            </button>
            <button
              className={`rounded-md px-6 w-fit text-[14px] border border-black dark:border-[#f5f5f5] text-black dark:text-[#f5f5f5] py-2 transition-all duration-300 hover:bg-gray-100 dark:hover:bg-white/5 flex items-center gap-2 ${normal_poppins.className}`}
            >
              Answer
            </button>
          </>
        )}
      </div>
      {showOutput && (
        <div className="w-full border border-black dark:border-[#f5f5f5] overflow-hidden rounded-lg flex flex-col bg-white dark:bg-[#1f1f1f]">
          <div
            className={`w-full flex flex-row justify-between h-11 items-center px-2 py-2 border-b border-black dark:border-[#f5f5f5] flex-shrink-0 ${normal_poppins.className}`}
          >
            <span
              className={cn(
                "tracking-tight bg-[#f5f5f5] px-5 py-1.5 rounded-md text-[12px] dark:bg-[#1f1f1f]",
                thin_poppins.className,
              )}
            >
              Output
            </span>
            <span
              onClick={() => setShowOutput(false)}
              className={cn(
                "tracking-tight bg-black dark:bg-[#454545] text-white px-5 py-1.5 rounded-md text-[12px] cursor-pointer",
                thin_poppins.className,
              )}
            >
              Hide
            </span>
          </div>
          <div className="h-[22vh] min-h-[160px] max-h-[320px] overflow-auto bg-white dark:bg-[#1f1f1f]">
            <InteractiveConsole session={session} />
          </div>
        </div>
      )}
    </div>
  );
}
