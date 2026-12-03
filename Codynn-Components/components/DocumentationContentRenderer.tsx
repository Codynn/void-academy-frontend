"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import dynamic from "next/dynamic";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import StaticCodeBlock from "./StaticCodeBlock";
import CodeBlock from "./CodeBlock";
import type { HtmlCssJsValue } from "./HtmlCssJsPlayground";

const HtmlCssJsPlayground = dynamic(
  () => import("./HtmlCssJsPlayground").then((m) => m.HtmlCssJsPlayground),
  { ssr: false },
);

const queryClient = new QueryClient();

export interface WorksheetBlockState {
  blockIndex: number;
  // playground block fields
  html?: string;
  css?: string;
  js?: string;
  // code block fields
  code?: string;
  language?: string;
}

export interface DocumentationContentRendererProps {
  content: string;
  onChangeBlock?: (blockIndex: number, value: HtmlCssJsValue) => void;
  savedBlocks?: WorksheetBlockState[];
  readOnly?: boolean;
  onRunCode?: (code: string, language: string) => Promise<{ output?: string; error?: string }>;
  className?: string;
}

export function DocumentationContentRenderer({
  content,
  onChangeBlock,
  savedBlocks,
  readOnly = false,
  onRunCode,
  className,
}: DocumentationContentRendererProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  // Stable refs so createRoot-rendered components always call the latest callbacks
  const onChangeBlockRef = useRef(onChangeBlock);
  const onRunCodeRef = useRef(onRunCode);
  const savedBlocksRef = useRef(savedBlocks);
  useEffect(() => { onChangeBlockRef.current = onChangeBlock; }, [onChangeBlock]);
  useEffect(() => { onRunCodeRef.current = onRunCode; }, [onRunCode]);
  useEffect(() => { savedBlocksRef.current = savedBlocks; }, [savedBlocks]);

  // Track roots so we can update playgrounds when savedBlocks change
  const playgroundRootsRef = useRef<Map<number, ReturnType<typeof createRoot>>>(new Map());
  // Track which block indices belong to playground vs code blocks
  const playgroundIndicesRef = useRef<Set<number>>(new Set());

  const renderPlayground = useCallback(
    (root: ReturnType<typeof createRoot>, blockIndex: number, html: string, css: string, js: string) => {
      root.render(
        <QueryClientProvider client={queryClient}>
          <HtmlCssJsPlayground
            html={html}
            css={css}
            js={js}
            readOnly={readOnly}
            onChange={
              onChangeBlockRef.current
                ? (v: HtmlCssJsValue) => onChangeBlockRef.current?.(blockIndex, v)
                : undefined
            }
          />
        </QueryClientProvider>,
      );
    },
    [readOnly],
  );

  const processBlocks = useCallback(() => {
    const container = contentRef.current;
    if (!container) return;

    let blockIndex = 0;

    // Pass 1: static snippet blocks (no index needed)
    const snippetBlocks = container.querySelectorAll(
      'pre[data-type="snippet"], pre[data-type="staticCodeBlock"], pre.static-snippet-block',
    );
    snippetBlocks.forEach((block) => {
      if ((block as HTMLElement).dataset.rendered) return;
      (block as HTMLElement).dataset.rendered = "true";
      const codeEl = block.querySelector("code");
      const codeText = codeEl ? codeEl.textContent || "" : (block as HTMLElement).textContent || "";
      const title = block.getAttribute("title") || undefined;
      const wrapper = document.createElement("div");
      block.parentNode?.insertBefore(wrapper, block);
      (block as HTMLElement).style.display = "none";
      createRoot(wrapper).render(
        <QueryClientProvider client={queryClient}>
          <StaticCodeBlock code={codeText} title={title} />
        </QueryClientProvider>,
      );
    });

    // Pass 2: HTML/CSS/JS playground blocks
    const htmlCssJsBlocks = container.querySelectorAll('div[data-type="htmlCssJsBlock"]');
    htmlCssJsBlocks.forEach((block) => {
      if ((block as HTMLElement).dataset.rendered) return;
      (block as HTMLElement).dataset.rendered = "true";
      const currentIndex = blockIndex++;

      const decode = (s: string) =>
        s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"');

      const defaultHtml = decode(block.getAttribute("data-html") || "");
      const defaultCss = decode(block.getAttribute("data-css") || "");
      const defaultJs = decode(block.getAttribute("data-js") || "");

      const saved = savedBlocksRef.current?.find((b) => b.blockIndex === currentIndex);
      const html = saved?.html ?? defaultHtml;
      const css = saved?.css ?? defaultCss;
      const js = saved?.js ?? defaultJs;

      const wrapper = document.createElement("div");
      block.parentNode?.insertBefore(wrapper, block);
      (block as HTMLElement).style.display = "none";
      const root = createRoot(wrapper);
      playgroundRootsRef.current.set(currentIndex, root);
      playgroundIndicesRef.current.add(currentIndex);
      renderPlayground(root, currentIndex, html, css, js);
    });

    // Pass 3: interactive code blocks (remaining pre tags)
    const codeBlocks = container.querySelectorAll("pre");
    codeBlocks.forEach((pre) => {
      if ((pre as HTMLElement).dataset.rendered) return;
      (pre as HTMLElement).dataset.rendered = "true";

      const codeEl = pre.querySelector("code");
      const codeText = codeEl ? codeEl.textContent || "" : (pre as HTMLElement).textContent || "";
      const htmlCode = codeEl ? codeEl.innerHTML : undefined;
      let initialLanguage = "python";
      if (codeEl?.className) {
        const langMatch = codeEl.className.match(/language-([a-zA-Z0-9]+)/);
        if (langMatch) initialLanguage = langMatch[1];
      }

      const wrapper = document.createElement("div");
      pre.parentNode?.insertBefore(wrapper, pre);
      (pre as HTMLElement).style.display = "none";
      createRoot(wrapper).render(
        <QueryClientProvider client={queryClient}>
          <CodeBlock
            code={codeText}
            htmlCode={htmlCode}
            initialLanguage={initialLanguage}
            onRunCode={onRunCodeRef.current}
          />
        </QueryClientProvider>,
      );
    });
  }, [renderPlayground]);

  // Initial hydration when content changes
  useEffect(() => {
    if (!content) return;
    // Reset rendered markers and roots when content changes
    playgroundRootsRef.current.clear();
    playgroundIndicesRef.current.clear();
    const container = contentRef.current;
    if (container) {
      container.querySelectorAll("[data-rendered]").forEach((el) => {
        delete (el as HTMLElement).dataset.rendered;
      });
    }
    processBlocks();
    if (!container) return;
    const observer = new MutationObserver(() => processBlocks());
    observer.observe(container, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [content, processBlocks]);

  // Re-render playgrounds when savedBlocks change (e.g. data loads after mount)
  // Only update playground blocks, not code blocks (they manage their own state)
  useEffect(() => {
    if (!savedBlocks?.length) return;
    const container = contentRef.current;
    if (!container) return;
    let blockIndex = 0;
    // Skip static snippet blocks (same logic as processBlocks Pass 1)
    container.querySelectorAll(
      'pre[data-type="snippet"], pre[data-type="staticCodeBlock"], pre.static-snippet-block',
    ).forEach(() => {}); // already rendered, just need to count

    container.querySelectorAll('div[data-type="htmlCssJsBlock"]').forEach((block) => {
      const currentIndex = blockIndex++;
      if (!playgroundIndicesRef.current.has(currentIndex)) return;
      const root = playgroundRootsRef.current.get(currentIndex);
      if (!root) return;
      const decode = (s: string) =>
        s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"');
      const defaultHtml = decode(block.getAttribute("data-html") || "");
      const defaultCss = decode(block.getAttribute("data-css") || "");
      const defaultJs = decode(block.getAttribute("data-js") || "");
      const saved = savedBlocks.find((b) => b.blockIndex === currentIndex);
      renderPlayground(root, currentIndex, saved?.html ?? defaultHtml, saved?.css ?? defaultCss, saved?.js ?? defaultJs);
    });
  }, [savedBlocks, renderPlayground]);

  return (
    <div className={`tiptap-editor${className ? ` ${className}` : ""}`}>
      <div
        ref={contentRef}
        className="ProseMirror"
        // biome-ignore lint: dangerouslySetInnerHTML for doc content
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
}

export default DocumentationContentRenderer;
