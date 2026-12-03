import { useVideoContent } from "@/contexts/EpisodeProvider";
import { backgroundClip } from "html2canvas/dist/types/css/property-descriptors/background-clip";
import React from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const VideoCourseToHtml = ({ content }: { content: any }) => {
  const { videoCourseData } = useVideoContent();

  return (
    <>
      {content?.blocks?.map(function (block: any, i: number) {
        switch (block.type) {
          case "heading":
            return (
              <h2
                key={block.id}
                id={block.id}
                className="text-black/60 dark:text-[rgba(255,255,255,0.6)] text-3xl mt-8"
              >
                - {block.data.text}
              </h2>
            );

          case "paragraph":
            return (
              <p
                key={block.id}
                id={block.id}
                className="text-lg mt-4 text-justify"
              >
                {block.data.text}
              </p>
            );

          case "code":
            return (
              <pre key={block.id} id={block.id} className="rounded-lg mt-8">
                <SyntaxHighlighter
                  language={videoCourseData?.language || "javascript"}
                  customStyle={{
                    borderRadius: "8px",
                    padding: "16px",
                    backgroundColor: "#f5f5f5",
                  }}
                >
                  {block.data.code}
                </SyntaxHighlighter>
              </pre>
            );

          default:
            return null;
        }
      })}
    </>
  );
};

export default VideoCourseToHtml;
