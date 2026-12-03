import { cn } from "../../lib/utils";
import { useTheme } from "next-themes";
import React from "react";

export function Heading({ id, data }: { id: string; data: any }) {
	const {theme} = useTheme();
	return (
		<h2
			id={id}
			// className="text-black mt-3 mb-1 font-[500] text-lg flex tracking-wide dark:text-[#f5f5f5]"
			className={cn(theme === 'dark' ? 'text-white' : 'text-black dark:text-[#f5f5f5]', 'mt-3 mb-1 font-[500] text-lg flex tracking-wide')}
		>
			{data.text}
		</h2>
	);
}
