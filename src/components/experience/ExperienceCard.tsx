import type { CSSProperties } from "react";
import Link from "next/link";
import type { ExperienceItem } from "@/types/resume";

type ExperienceCardProps = {
  accent: string;
  index: number;
  item: ExperienceItem;
  tilt: string;
};

export function ExperienceCard({
  accent,
  index,
  item,
  tilt,
}: ExperienceCardProps) {
  return (
    <Link
      href={`/experience/${item.slug}`}
      className="exhibit-card"
      aria-label={`${item.role} at ${item.company}, ${item.period}`}
      style={
        {
          "--tilt": tilt,
          "--accent": accent,
        } as CSSProperties
      }
    >
      <div className="exhibit-art">
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="exhibit-info">
        <p className="exhibit-period">{item.period}</p>
        <h3>{item.role}</h3>
        <p className="exhibit-company">{item.company}</p>
        <p>{item.details}</p>
      </div>
    </Link>
  );
}
