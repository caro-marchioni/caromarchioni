type ExperienceArrowProps = {
  direction: "left" | "right";
  onClick: () => void;
};

export function ExperienceArrow({ direction, onClick }: ExperienceArrowProps) {
  const isLeft = direction === "left";

  return (
    <button
      type="button"
      className={`exhibit-arrow exhibit-arrow-${direction}`}
      aria-label={`Scroll experience ${direction}`}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d={isLeft ? "M15 5 8 12l7 7" : "m9 5 7 7-7 7"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
