"use client";

import { experienceRailConfig } from "@/config/home";
import { resume } from "@/lib/resume";
import { useExperienceRail } from "@/hooks/useExperienceRail";
import { ExperienceArrow } from "@/components/experience/ExperienceArrow";
import { ExperienceCard } from "@/components/experience/ExperienceCard";

export function ExperienceSection() {
  const { railRef, scrollExhibits, showArrows } = useExperienceRail(
    resume.experience.length
  );

  return (
    <section
      id="experience"
      className="gallery-section"
      aria-labelledby="experience-section-title"
    >
      <div className="section-heading">
        <h3 className="gallery-kicker">Portfolio</h3>
        <h2 id="experience-section-title">
          A multidisciplinary background applied to real business needs
        </h2>
      </div>

      <div className="exhibit-rail">
        {showArrows ? (
          <ExperienceArrow
            direction="left"
            onClick={() => scrollExhibits("left")}
          />
        ) : null}

        <div ref={railRef} className="exhibit-wall">
          {resume.experience.map((item, index) => (
            <ExperienceCard
              key={`${item.role}-${item.period}`}
              accent={
                experienceRailConfig.accentColors[
                  index % experienceRailConfig.accentColors.length
                ]
              }
              index={index}
              item={item}
              tilt={
                experienceRailConfig.tilt[
                  index % experienceRailConfig.tilt.length
                ]
              }
            />
          ))}
        </div>

        {showArrows ? (
          <ExperienceArrow
            direction="right"
            onClick={() => scrollExhibits("right")}
          />
        ) : null}
      </div>
    </section>
  );
}
