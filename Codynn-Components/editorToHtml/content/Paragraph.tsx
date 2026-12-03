import { cn } from "../../lib/utils";
import { useTheme } from "next-themes";

export function Paragraph({ id, data }: { id: string; data: any }) {
  const { theme } = useTheme();

  return (
    <p
      id={id}
      className={cn(
        theme === "dark" ? "text-white" : "text-black dark:text-[#f5f5f5]",
        "mb-1 mt-3 text-opacity-65 w-full h-fit",
      )}
      dangerouslySetInnerHTML={{ __html: data?.text ?? "" }}
    />
  );
}
