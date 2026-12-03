import { cn } from "../../lib/utils";
import { useTheme } from "next-themes";

export function Code({ id, data }: { id: string; data: any }) {
  const { theme } = useTheme();
  // SSR-safe (no document): strip tags and decode entities so the code is in the server HTML.
  function htmlToPlainText(htmlString: string = "") {
    return String(htmlString)
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;/g, " ")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
      .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
      .replace(/&amp;/g, "&");
  }
  return (
    <pre
      className={cn(
        "mt-3 mb-1 w-full overflow-x-auto rounded-md border",
        theme === "dark"
          ? "bg-[#1e1e1e] border-[#333] text-[#d4d4d4] dark:border-[#f5f5f5]"
          : "bg-[#f5f5f5] border-[#e0e0e0] text-[#1e1e1e] dark:bg-[#1f1f1f] dark:border-[#454545] dark:text-[#f5f5f5]",
      )}
    >
      <code
        id={id}
        className="block py-[9px] px-4 font-mono text-base font-normal tracking-wide whitespace-pre"
      >
        {htmlToPlainText(data.code)}
      </code>
    </pre>
  );
}
