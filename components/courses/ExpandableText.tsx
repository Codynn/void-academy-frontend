"use client";
import { useState } from "react";

const ExpandableText = ({
  intro,
  remainingText,
}: {
  intro: string;
  remainingText?: string;
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="whitespace-pre-line tracking-normal h-fit text-black/40 dark:text-[rgba(255,255,255,0.4)] mt-3 text-justify text-[12px] sm:text-[13px] leading-normal">
      <p>
        {intro}
        {remainingText && (
          <>
            <span className={expanded ? "" : "hidden"}> {remainingText}</span>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="ml-1 text-black/60 dark:text-[rgba(255,255,255,0.6)] cursor-pointer"
            >
              {expanded ? "See less" : "See more"}
            </button>
          </>
        )}
      </p>
    </div>
  );
};

export default ExpandableText;
