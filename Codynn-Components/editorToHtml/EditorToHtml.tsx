"use client";
import * as Content from "./content";

export default function EditorToHtml({ content }: { content: any }) {
  try {
    let parsedContent = JSON.parse(content);
    return (
      <article
        className={`hide-scrollbar flex flex-col overflow-y-auto max-w-[1000px] h-full`}
      >
        {parsedContent?.blocks?.map((block: any, i: number) => {
          switch (block.type) {
            case "heading":
              return (
                <Content.Heading
                  key={block.id}
                  id={block.id}
                  data={block.data}
                />
              );

            case "paragraph":
              return (
                <Content.Paragraph
                  key={block.id}
                  id={block.id}
                  data={block.data}
                />
              );
              break;

            case "simpleImage":
              return (
                <Content.SimpleImage
                  key={block.id}
                  id={block.id}
                  data={block.data}
                />
              );
              break;

            case "raw":
              return (
                <Content.RawHtml
                  key={block.id}
                  id={block.id}
                  data={block.data}
                />
              );
              break;

            case "code":
              return (
                <Content.Code key={block.id} id={block.id} data={block.data} />
              );
              break;
            case "list":
              return (
                <Content.List key={block.id} id={block.id} data={block.data} />
              );
              break;
            case "table":
              return (
                <Content.Table key={block.id} id={block.id} data={block.data} />
              );
            case "delimiter":
              return <Content.Delimiter key={block.id} id={block.id} />;

            case "embed":
              return <Content.Embed key={block.id} data={block.data} />;

            default:
              return (
                <Content.Default
                  key={block.id}
                  id={block.id}
                  data={block.data}
                />
              );
          }
        })}
      </article>
    );
  } catch (e) {
    return <div>{content}</div>;
  }
}
