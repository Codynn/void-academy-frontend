"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

interface StaticCodeBlockProps {
  code: string;
  htmlCode?: string;
  title?: string;
}

const StaticCodeBlock = ({ code, htmlCode, title }: StaticCodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = (code || "").split("\n");

  return (
    <div className="group relative rounded-xl overflow-hidden border border-[#2a2a2a] bg-[#1e1e1e] my-6 font-sans dark:border-[#f5f5f5]">
      <div className="flex items-center justify-between border-b border-black/20 bg-[#191919] px-4 py-2 dark:border-[#454545]">
        {title && (
          <div className="text-sm font-semibold text-white/90">{title}</div>
        )}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors"
            title="Copy snippet"
          >
            {copied ? (
              <Check size={14} className="text-green-400" />
            ) : (
              <Copy size={14} />
            )}
          </button>
        </div>
      </div>
      <div
        className="min-h-[70px] max-h-[55vh] overflow-auto"
        style={{ msOverflowStyle: "none", scrollbarWidth: "none" }}
      >
        <div className="flex font-mono text-[12px] sm:text-[13.5px] leading-[1.6]">
          <div className="flex flex-col text-right text-[#5c5c5c] select-none shrink-0 py-4 px-2 sm:px-4 bg-[#1a1a1a] dark:text-[rgba(255,255,255,0.8)]">
            {lines.map((_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>
          <div className="min-w-0 flex-1 py-4 px-3 sm:px-4 overflow-x-auto bg-[#1e1e1e]">
            {htmlCode ? (
              <code
                className="block whitespace-pre text-[#e4e4f0]"
                dangerouslySetInnerHTML={{ __html: htmlCode }}
              />
            ) : (
              <code className="block whitespace-pre text-[#e4e4f0]">
                {code}
              </code>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaticCodeBlock;
