import "./styles.css";

export function Paragraph({ id, data }: { id: string; data: any }) {
  const htmlParser = new DOMParser();
  const parsedDocument = htmlParser.parseFromString(data?.text, "text/html");
  const parsedBody = parsedDocument.body;

  // Modify links to open in a new tab and style them
  const links = parsedBody.querySelectorAll("a");
  links.forEach((link) => {
    link.setAttribute("target", "_blank");
    link.style.textDecoration = "underline blue";
    link.style.color = "blue";
    link.style.textUnderlineOffset = "2px";
  });

  // Replace (((...))) with <span class="bg-white dark:bg-[#1f1f1f] border">...</span>
  parsedBody.innerHTML = parsedBody.innerHTML.replace(
    /\(\(\((.*?)\)\)\)/g,
    `<span class="bg-gray-300 px-1 py-0.5 mx-0.5 inline-flex items-center ">$1</span>`
  );

  return (
    <>
      <p
        id={id}
        className="text-black dark:text-[#f5f5f5] whitespace-pre text-wrap w-full max-w-full h-fit"
        dangerouslySetInnerHTML={{ __html: parsedBody.innerHTML }}
      ></p>
      <br />
    </>
  );
}
