"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Sparkles } from "lucide-react";

//@ts-ignore
import { PanelGroup, Panel, PanelResizeHandle } from "react-resizable-panels";

const CodeEditor = dynamic(() => import("./CodeEditor"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center text-xs text-white/40">
      Loading editor…
    </div>
  ),
});

type Tab = "html" | "css" | "js";

const TABS: { key: Tab; label: string }[] = [
  { key: "html", label: "HTML" },
  { key: "css", label: "CSS" },
  { key: "js", label: "JS" },
];

const MONACO_LANGUAGE: Record<Tab, string> = {
  html: "html",
  css: "css",
  js: "javascript",
};

export const BOILERPLATES: Record<Tab, string> = {
  html: `\n<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n  <title>HTML Boilerplate</title>\n</head>\n<body>\n  <h1>Change Me</h1>\n</body>\n</html>\n`,
  css: `body {\n  font-family: sans-serif;\n  padding: 1rem;\n}`,
  js: `console.log("Hello from JS!");`,
};

const EMPTY_STATE_COPY: Record<Tab, { title: string; action: string }> = {
  html: {
    title: "This HTML tab is empty.",
    action: "Generate HTML boilerplate",
  },
  css: { title: "This CSS tab is empty.", action: "Generate CSS boilerplate" },
  js: { title: "This JS tab is empty.", action: "Generate JS boilerplate" },
};

export interface HtmlCssJsValue {
  html: string;
  css: string;
  js: string;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isMobile;
}

export function HtmlCssJsPlayground({
  html,
  css,
  js,
  onChange,
  readOnly = false,
  className,
}: HtmlCssJsValue & {
  onChange?: (value: HtmlCssJsValue) => void;
  readOnly?: boolean;
  className?: string;
}) {
  const [code, setCode] = useState<HtmlCssJsValue>({ html, css, js });
  const [activeTab, setActiveTab] = useState<Tab>("html");
  const isMobile = useIsMobile();
  const [iframeSrc, setIframeSrc] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  const objectUrlRef = useRef<string | null>(null);

  // Sync external prop changes (e.g. when savedBlocks load)
  useEffect(() => {
    setCode({ html, css, js });
  }, [html, css, js]);

  const handleCodeChange = (value: string) => {
    if (readOnly) return;
    const next = { ...code, [activeTab]: value };
    setCode(next);
    onChange?.(next);
  };

  const handleInsertBoilerplate = (tab: Tab) => {
    if (readOnly) return;
    const next = { ...code, [tab]: BOILERPLATES[tab] };
    setCode(next);
    onChange?.(next);
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      const documentHtml = `<!DOCTYPE html>\n<html>\n<head><style>${code.css}</style></head>\n<body>\n${code.html}\n<script>try {\n${code.js}\n} catch (err) { console.error(err); }</script>\n</body>\n</html>`;
      let title = "";
      try {
        title = new DOMParser()
          .parseFromString(code.html, "text/html")
          .title.replace(/\s+/g, " ")
          .trim();
      } catch {
        title = "";
      }
      setPreviewTitle(title);
      const blob = new Blob([documentHtml], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      setIframeSrc(url);
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = url;
    }, 400);
    return () => clearTimeout(timeout);
  }, [code.html, code.css, code.js]);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, []);

  const isActiveTabEmpty = code[activeTab].trim().length === 0;

  return (
    <div
      className={`not-prose my-6 w-full overflow-hidden rounded-xl border border-[#2a2a2a] h-[70vh] min-h-[420px] md:h-[420px] md:min-h-0${className ? ` ${className}` : ""}`}
      contentEditable={false}
    >
      <PanelGroup
        direction={isMobile ? "vertical" : "horizontal"}
        className="flex h-full w-full data-[panel-group-direction=vertical]:flex-col"
      >
        <Panel
          defaultSize={50}
          minSize={20}
          className="flex flex-col bg-[#1e1e1e]"
        >
          <div className="flex items-center justify-between gap-1 border-b border-black/20 bg-[#191919] px-3 py-1.5 dark:border-[#454545]">
            <div className="flex items-center gap-1">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${activeTab === tab.key ? "bg-white/10 text-white" : "text-white/50 hover:text-white/80"}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            {!readOnly && (
              <button
                type="button"
                onClick={() => handleInsertBoilerplate(activeTab)}
                title={`Replace ${activeTab.toUpperCase()} with boilerplate`}
                className="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-white/40 transition-colors hover:bg-white/10 hover:text-white/80 cursor-pointer"
              >
                <Sparkles className="h-3 w-3" />
                Boilerplate
              </button>
            )}
          </div>
          <div className="relative flex-1">
            <CodeEditor
              key={activeTab}
              code={code[activeTab]}
              language={MONACO_LANGUAGE[activeTab]}
              theme="dark"
              fontSize={13}
              onChange={handleCodeChange}
              readOnly={readOnly}
            />
            {!readOnly && isActiveTabEmpty && (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-start justify-center pt-10">
                <div className="pointer-events-auto flex flex-col items-center gap-3 px-6 text-center">
                  <p className="text-xs text-white/40">
                    {EMPTY_STATE_COPY[activeTab].title}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleInsertBoilerplate(activeTab)}
                    className="flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white cursor-pointer dark:border-[#454545] dark:hover:border-[#454545]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {EMPTY_STATE_COPY[activeTab].action}
                  </button>
                </div>
              </div>
            )}
          </div>
        </Panel>
        <PanelResizeHandle className="relative flex w-px items-center justify-center bg-none after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:outline-none data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full" />
        <Panel defaultSize={50} minSize={20} className="flex flex-col bg-white dark:bg-[#1f1f1f]">
          <div
            title={previewTitle || "Preview"}
            className="truncate border-b border-black/10 bg-[#f2f2f2] px-3 py-1.5 text-xs font-medium text-black/60 dark:border-[#454545] dark:bg-[#262626] dark:text-[rgba(255,255,255,0.6)]"
          >
            {previewTitle || "Preview"}
          </div>
          <iframe
            title={previewTitle || "Live preview"}
            src={iframeSrc}
            sandbox="allow-scripts allow-modals allow-forms allow-popups allow-same-origin"
            className="h-full w-full flex-1 border-0 bg-white dark:bg-[#1f1f1f]"
          />
        </Panel>
      </PanelGroup>
    </div>
  );
}

export default HtmlCssJsPlayground;
