import { useEffect, useRef, useState } from "react";
import "./pet.css";
const poses = [
  "stretch",
  "nap",
  "sit",
  "walk",
  "sit",
  "stretch",
  "walk",
  "sit",
] as const;
export function WangWang() {
  const [index, next] = useState(0);
  const [reaction, react] = useState("");
  const taps = useRef<number[]>([]);
  useEffect(() => {
    const tick = () => {
      if (document.hidden) return;
      if (reaction) {
        react("");
        next(2);
      } else next((i) => (i + 1) % poses.length);
    };
    const timer = setInterval(
      tick,
      reaction ? 1800 : poses[index] === "walk" ? 3000 : 6500,
    );
    return () => clearInterval(timer);
  }, [index, reaction]);
  const pose = reaction || poses[index],
    flat = pose === "stretch" || pose === "nap";
  return (
    <button
      aria-label="Pet Wang Wang"
      title="旺旺 · Wang Wang"
      className={"pet " + pose + (index >= 3 && index < 6 ? " away" : "")}
      onClick={() => {
        const now = Date.now();
        taps.current = [...taps.current.filter((t) => now - t < 1800), now];
        react(taps.current.length >= 4 ? "alert" : "happy");
      }}
    >
      <svg
        viewBox="0 0 40 36"
        shapeRendering="crispEdges"
        aria-hidden
        stroke="#483945"
        fill="#fffaf0"
        strokeLinejoin="round"
      >
        <ellipse
          cx="20"
          cy="32"
          rx={flat ? 18 : 13}
          ry="2"
          fill="#17223866"
          stroke="none"
        />
        <path
          className="tail"
          d={
            flat
              ? "M17 17V10H19V7H22V5H26V7H28V11H26V13H23V17Z"
              : "M25 23V16H28V13H32V14H35V17H37V22H35V25H30V27H25Z"
          }
        />
        <path fill="#e3d5cb" d="M10 25V20H12V17H28V20H30V28H27V31H13V29H10Z" />
        {[false, true].map((mirror) => (
          <g
            key={String(mirror)}
            transform={mirror ? "translate(40 0) scale(-1 1)" : ""}
          >
            {flat ? (
              <>
                <path d="M12 19H9V16H6V14H2V15H1V19H3V21H6V23H12Z" />
                <path d="M14 28H8V30H4V31H2V34H9V33H14V32H17Z" />
              </>
            ) : (
              <path
                className={mirror ? "paw other" : "paw"}
                d="M12 25V30H10V33H17V31H18V26"
              />
            )}
          </g>
        ))}
        <g transform={flat ? "translate(0 9)" : ""}>
          <g className="face">
            <path d="M9 12V4H10V2H14V4H16V5H24V4H26V2H30V4H31V12H33V15H34V19H32V22H28V24H12V22H8V19H6V15H7V12Z" />
            <path
              fill="white"
              stroke="none"
              d="M9 13H11V10H14V8H17V7H23V8H26V10H29V13H31V18H28V21H12V18H9Z"
            />
            <path
              fill="#efa993"
              stroke="none"
              d="M11 5H13V7H15V8H13V10H11ZM29 5H27V7H25V8H27V10H29Z"
            />
            {pose === "nap" || pose === "happy" ? (
              <path fill="none" d="M12 14V15H16V14M24 14V15H28V14" />
            ) : (
              <>
                <path fill="#211d2a" d="M12 13H15V16H12ZM25 13H28V16H25Z" />
                <path stroke="white" d="M12 13H13M25 13H26" />
              </>
            )}
            <path fill="#493640" d="M18 16H22V18H21V19H19V18H18Z" />
            {!flat && <path fill="#ff9b9d" d="M17 19H23V21H22V23H18V21H17Z" />}
            <path fill="none" d="M16 19V20H19V19H21V20H24V19" />
          </g>
        </g>
        {pose === "happy" && (
          <path
            stroke="#893148"
            fill="#ff5779"
            d="M31 3H34V5H36V3H39V7H38V8H37V9H36V10H34V9H33V8H32V7H31Z"
          />
        )}
        {pose === "alert" && (
          <path fill="#ffd842" d="M34 1H38V8H34ZM34 10H38V13H34Z" />
        )}
      </svg>
    </button>
  );
}
