type Direction = "up-right" | "up" | "left" | "right";

const paths: Record<Direction, string> = {
  "up-right": "M6 18 18 6 M8 6h10v10",
  up: "M12 19V5 M6 11l6-6 6 6",
  left: "M19 12H5 M11 6l-6 6 6 6",
  right: "M5 12h14 M13 6l6 6-6 6",
};

export function ArrowIcon({
  direction = "up-right",
  className = "",
}: {
  direction?: Direction;
  className?: string;
}) {
  return (
    <svg
      className={`arrow-icon ${className}`.trim()}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[direction]} />
    </svg>
  );
}
