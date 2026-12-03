"use client";
import Image from "next/image";
import { useState } from "react";
import FilledStar from "@/public/assets/filledStar.svg";
import NotFilledStar from "@/public/assets/notFilledStar.svg";

export default function RatingInput({
  maxRating,
  value,
  onChange,
  starSize,
  gap,
  showHover = true,
}: {
  maxRating: number;
  value: number;
  onChange?: (value: number) => void;
  starSize?: number;
  gap?: number;
  showHover?: boolean;
}) {
  const [hoveredRating, setHoveredRating] = useState(0);
  return (
    <div
      className={`flex items-center justify-start`}
      style={{ gap: isNaN(Number(gap)) ? 16 : gap }}
    >
      {[...Array(maxRating)].map((_, ratingNumber) => {
        ratingNumber++;
        return (
          <Image
            className="cursor-pointer"
            key={ratingNumber}
            src={
              ratingNumber <= value || ratingNumber <= hoveredRating
                ? FilledStar
                : NotFilledStar
            }
            {
              ...(showHover && {
                onMouseEnter: () => setHoveredRating(ratingNumber),
                onMouseLeave: () => setHoveredRating(value),
              })
            }
            onClick={() => onChange && onChange(ratingNumber)}
            alt={"empty star"}
            width={starSize ?? 16}
            height={starSize ?? 16}
          />
        );
      })}
    </div>
  );
}
