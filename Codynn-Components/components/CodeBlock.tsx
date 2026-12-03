"use client";

import React, { useState } from "react";
import { Play, Loader2, Copy, Check, RotateCcw } from "lucide-react";

interface CodeBlockProps {
  code: string;
  htmlCode?: string;
  initialLanguage?: string;
  onRunCode?: (code: string, language: string) => Promise<{ output?: string; error?: string }>;
}

const CodeBlock = ({ code, htmlCode, initialLanguage, onRunCode }: CodeBlockProps) => {
  const [activeTab, setActiveTab] = useState<"code" | "output">("code");
  const language = initialLanguage || "python";
  const [output, setOutput] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const handleRun = async () => {
    if (!onRunCode) return;
    setOutput(null);
    setError(null);
    setActiveTab("output");
    setIsPending(true);
    try {
      const res = await onRunCode(code, language);
      if (res?.error) setError(res.error);
      else setOutput(res?.output ?? "");
    } catch {
      setError("Something went wrong while running this code.");
    } finally {
      setIsPending(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setOutput(null);
    setError(null);
    setActiveTab("code");
  };

  const lines = (code || "").split("\n");

  return (
    <div className="group relative rounded-xl overflow-hidden border border-[#2a2a2a] bg-[#1e1e1e] my-6 font-sans dark:border-[#f5f5f5]">
      <div className="flex flex-wrap items-center justify-between gap-x-2 border-b border-black/20 bg-[#191919] px-3 sm:px-4 dark:border-[#454545]">
        <div className="flex items-center gap-4 sm:gap-6">
          <button
            onClick={() => setActiveTab("code")}
            className={`py-3 text-sm font-semibold transition-colors border-b-2 ${activeTab === "code" ? "text-white border-white" : "text-white/50 hover:text-white border-transparent"}`}
          >
            Code
          </button>
          {onRunCode && (
            <button
              onClick={() => setActiveTab("output")}
              className={`py-3 text-sm font-semibold transition-colors border-b-2 flex items-center gap-2 ${activeTab === "output" ? "text-white border-white" : "text-white/50 hover:text-white border-transparent"}`}
            >
              Output
              {isPending && <Loader2 size={12} className="animate-spin text-white/50" />}
            </button>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 py-2">
          <div className="bg-[#28283c] text-white/70 text-xs rounded-md px-2 py-1.5 border border-white/10 hidden sm:block mr-2 uppercase tracking-wide dark:border-[#454545]">
            {language}
          </div>
          <button onClick={handleReset} className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors" title="Reset Output">
            <RotateCcw size={14} />
          </button>
          <button onClick={handleCopy} className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors" title="Copy code">
            {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          </button>
          {onRunCode && (
            <button
              onClick={handleRun}
              disabled={isPending}
              className="flex items-center gap-1.5 rounded-md bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs font-bold px-3 py-1.5 ml-1 transition-colors disabled:opacity-60"
            >
              <Play size={12} fill="currentColor" />
              Run
            </button>
          )}
        </div>
      </div>
      <div className="min-h-[120px] max-h-[500px] overflow-auto" style={{ msOverflowStyle: "none", scrollbarWidth: "none" }}>
        {activeTab === "code" && (
          <div className="flex font-mono text-[12px] sm:text-[13.5px] leading-[1.6]">
            <div className="flex flex-col text-right text-[#5c5c5c] select-none shrink-0 py-4 px-2 sm:px-4 bg-[#1a1a1a] dark:text-[rgba(255,255,255,0.8)]">
              {lines.map((_, i) => <span key={i}>{i + 1}</span>)}
            </div>
            <div className="min-w-0 flex-1 py-4 px-3 sm:px-4 overflow-x-auto bg-[#1e1e1e]">
              {htmlCode ? (
                <code className="block whitespace-pre text-[#e4e4f0]" dangerouslySetInnerHTML={{ __html: htmlCode }} />
              ) : (
                <code className="block whitespace-pre text-[#e4e4f0]">{code}</code>
              )}
            </div>
          </div>
        )}
        {activeTab === "output" && (
          <div className="p-4 font-mono text-[12px] sm:text-[13.5px] leading-[1.6]">
            {isPending ? (
              <div className="text-white/40 flex items-center gap-2"><Loader2 size={14} className="animate-spin" /> Running code...</div>
            ) : error ? (
              <div className="text-red-400 whitespace-pre-wrap">{error}</div>
            ) : output !== null ? (
              <div className="text-[#a6e22e] whitespace-pre-wrap">{output || "(no output)"}</div>
            ) : (
              <div className="text-white/40 italic">No output yet. Click the &apos;Run&apos; button to execute this code.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeBlock;
