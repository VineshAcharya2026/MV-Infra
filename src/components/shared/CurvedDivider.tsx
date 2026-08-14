type CurvedDividerProps = {
  position?: "top" | "bottom";
  flip?: boolean;
  className?: string;
  fill?: string;
};

export function CurvedDivider({
  position = "bottom",
  flip = false,
  className = "",
  fill = "#ffffff",
}: CurvedDividerProps) {
  const transform = flip ? "scaleY(-1)" : undefined;

  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-none ${position === "top" ? "-mb-px" : "-mt-px"} ${className}`}
      style={{ transform }}
      aria-hidden
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 50"
        preserveAspectRatio="none"
        className="block h-8 w-full md:h-12"
      >
        <path d="M0,50V0c300,50,900,50,1200,0v50H0z" fill={fill} />
      </svg>
    </div>
  );
}

export function CurvedWaveDivider({
  className = "",
  fill = "#ffffff",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <div className={`pointer-events-none w-full ${className}`} aria-hidden>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 612 100"
        preserveAspectRatio="none"
        className="block h-12 w-full md:h-16"
      >
        <path
          d="M0,0v99c22-20.6,28.7-69.7,61.4-69.7c18.8,0,29.1,16.2,38.6,34V0L0,0z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
