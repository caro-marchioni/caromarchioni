"use client";

import { useRef } from "react";
import { experienceRailConfig } from "@/config/home";

export function useExperienceRail(itemCount: number) {
  const railRef = useRef<HTMLDivElement>(null);
  const showArrows = itemCount > experienceRailConfig.pageSize;

  function scrollExhibits(direction: "left" | "right") {
    const rail = railRef.current;
    if (!rail) return;

    const gap = parseFloat(getComputedStyle(rail).columnGap || "0") || 0;
    const amount = rail.clientWidth + gap;
    rail.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  }

  return {
    railRef,
    showArrows,
    scrollExhibits,
  };
}
