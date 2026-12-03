import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

//! DON'T USE THIS URL FOR CODE
export function seoFriendlyURL(url: string) {
  return url
    .trim()
    .toLowerCase()
    .split(/\s+/) // Split by whitespace
    .map(encodeURIComponent) // Encode each word
    .join("-"); // Join with hyphens
}
