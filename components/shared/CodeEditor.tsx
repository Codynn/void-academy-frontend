"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type KeyboardEvent,
} from "react";
import { Editor, type OnChange } from "@monaco-editor/react";
import { useTheme } from "next-themes";

// ─── Public types ────────────────────────────────────────────────────────────

export type CodeEditorTheme = "light" | "dark";

export interface CodeEditorProps {
  /** The code to display/edit. */
  code: string;
  /** Called with the new code on every change. */
  onChange?: (value: string) => void;

  /**
   * Explicit Monaco language id (e.g. "python", "cpp", "csharp").
   * Takes priority over `languageType` and `fileName` if provided.
   */
  language?: string;
  /**
   * Human-readable language name, as you'd show in a language picker
   * (e.g. "Python", "C++", "C#", "PHP"). Case-insensitive.
   */
  languageType?: string;
  /**
   * File name (or just an extension like "main.py"). Used to infer the
   * language when neither `language` nor `languageType` is given.
   */
  fileName?: string;

  /** "light" | "dark" — maps to Monaco's "vs" / "vs-dark" themes. */
  theme?: CodeEditorTheme;

  fontSize?: number;
  minFontSize?: number;
  maxFontSize?: number;
  /** Called when Ctrl/Cmd +/- changes the font size. */
  onFontSizeChange?: (size: number) => void;

  readOnly?: boolean;
  /** Wrapper div className. Defaults to a full-size block. */
  className?: string;
  /** Placeholder shown by Monaco when the editor is empty. */
  placeholder?: string;
}

// ─── Language resolution ────────────────────────────────────────────────────

// Extension -> Monaco language id
const EXTENSION_TO_MONACO: Record<string, string> = {
  js: "javascript",
  jsx: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  ts: "typescript",
  tsx: "typescript",
  py: "python",
  php: "php",
  html: "html",
  htm: "html",
  css: "css",
  scss: "scss",
  less: "less",
  json: "json",
  java: "java",
  c: "c",
  h: "c",
  cpp: "cpp",
  cc: "cpp",
  cxx: "cpp",
  hpp: "cpp",
  cs: "csharp",
  rb: "ruby",
  go: "go",
  rs: "rust",
  swift: "swift",
  kt: "kotlin",
  kts: "kotlin",
  dart: "dart",
  scala: "scala",
  clj: "clojure",
  cljs: "clojure",
  ex: "elixir",
  exs: "elixir",
  erl: "erlang",
  hs: "haskell",
  lua: "lua",
  r: "r",
  pl: "perl",
  pm: "perl",
  sh: "shell",
  bash: "shell",
  sql: "sql",
  yaml: "yaml",
  yml: "yaml",
  md: "markdown",
  xml: "xml",
  vue: "html",
  graphql: "graphql",
  gql: "graphql",
};

// Human-readable name (lowercased) -> Monaco language id
const NAME_TO_MONACO: Record<string, string> = {
  javascript: "javascript",
  js: "javascript",
  typescript: "typescript",
  ts: "typescript",
  python: "python",
  php: "php",
  html: "html",
  css: "css",
  json: "json",
  java: "java",
  c: "c",
  "c++": "cpp",
  cpp: "cpp",
  "c#": "csharp",
  csharp: "csharp",
  ruby: "ruby",
  go: "go",
  golang: "go",
  rust: "rust",
  swift: "swift",
  kotlin: "kotlin",
  dart: "dart",
  scala: "scala",
  clojure: "clojure",
  elixir: "elixir",
  erlang: "erlang",
  haskell: "haskell",
  lua: "lua",
  r: "r",
  perl: "perl",
  shell: "shell",
  bash: "shell",
  sql: "sql",
  yaml: "yaml",
  markdown: "markdown",
  xml: "xml",
};

function resolveLanguage({
  language,
  languageType,
  fileName,
}: Pick<CodeEditorProps, "language" | "languageType" | "fileName">): string {
  if (language) return language;

  if (languageType) {
    const key = languageType.trim().toLowerCase();
    if (NAME_TO_MONACO[key]) return NAME_TO_MONACO[key];
  }

  if (fileName) {
    const ext = fileName.split(".").pop()?.toLowerCase();
    if (ext && EXTENSION_TO_MONACO[ext]) return EXTENSION_TO_MONACO[ext];
  }

  return "plaintext";
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function CodeEditor({
  code,
  onChange,
  language,
  languageType,
  fileName,
  theme = "light",
  fontSize: fontSizeProp,
  minFontSize = 8,
  maxFontSize = 40,
  onFontSizeChange,
  readOnly = false,
  className,
  placeholder = "Write your code here",
}: CodeEditorProps) {
  // Follow the site theme so editors go dark with the rest of the page.
  const { resolvedTheme: siteTheme } = useTheme();
  const resolvedLanguage = useMemo(
    () => resolveLanguage({ language, languageType, fileName }),
    [language, languageType, fileName],
  );

  const [fontSize, setFontSize] = useState(fontSizeProp ?? 14);

  // Let the caller drive font size externally if they pass fontSize as a prop.
  useEffect(() => {
    if (fontSizeProp !== undefined) setFontSize(fontSizeProp);
  }, [fontSizeProp]);

  const changeFontSize = useCallback(
    (delta: number) => {
      setFontSize((prev) => {
        const next = Math.min(maxFontSize, Math.max(minFontSize, prev + delta));
        onFontSizeChange?.(next);
        return next;
      });
    },
    [maxFontSize, minFontSize, onFontSizeChange],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (!e.ctrlKey && !e.metaKey) return;

      if (e.key === "s" || e.key === "S") {
        // Block the browser's native "Save page" dialog.
        e.preventDefault();
        return;
      }
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        changeFontSize(1);
        return;
      }
      if (e.key === "-") {
        e.preventDefault();
        changeFontSize(-1);
      }
    },
    [changeFontSize],
  );

  const handleChange: OnChange = (value) => {
    onChange?.(value ?? "");
  };

  return (
    <div className={className ?? "w-full h-full"} onKeyDown={handleKeyDown}>
      <Editor
        height="100%"
        width="100%"
        value={code}
        language={resolvedLanguage}
        theme={theme === "dark" || siteTheme === "dark" ? "vs-dark" : "vs"}
        loading={null}
        options={{
          fontSize,
          minimap: { enabled: false },
          automaticLayout: true,
          lineNumbers: "on",
          wordWrap: "on",
          fixedOverflowWidgets: true,
          placeholder,
          wordBasedSuggestions: "allDocuments",
          quickSuggestions: true,
          readOnly,
          scrollbar: {
            vertical: "hidden",
            horizontal: "hidden",
            verticalScrollbarSize: 0,
            horizontalScrollbarSize: 0,
            alwaysConsumeMouseWheel: false,
          },
          scrollBeyondLastLine: false,
        }}
        onChange={handleChange}
      />
    </div>
  );
}
