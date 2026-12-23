import { useEffect, useRef, useState } from "react";
import "./pet.css";
const poses = ["sit", "walk", "sit", "nap", "sit", "walk"] as const;
export function WangWang() {
  const [index, next] = useState(0);
  const [reaction, react] = useState("");
  const taps = useRef<number[]>([]);
  useEffect(() => {
    const tick = () => {
      if (document.hidden) return;
      if (reaction) {
        react("");
        next(index >= 1 && index <= 4 ? 2 : 0);
      } else next((i) => (i + 1) % poses.length);
    };
    const timer = setInterval(
      tick,
      reaction ? 1800 : poses[index] === "walk" ? 3000 : 6500,
    );
    return () => clearInterval(timer);
  }, [index, reaction]);
  const pose = reaction || poses[index];
  const away = index >= 1 && index <= 4;
  return (
    <button
      aria-label="Pet Wang Wang"
      title="旺旺 · Wang Wang"
      className={[
        "pet",
        pose,
        away ? "away" : "",
        index === 5 ? "returning" : "",
      ].join(" ")}
      onClick={() => {
        const now = Date.now();
        taps.current = [...taps.current.filter((t) => now - t < 1800), now];
        react(taps.current.length >= 4 ? "alert" : "happy");
      }}
    >
      <span className="pup" aria-hidden="true" />
      {reaction && (
        <span className="response" aria-hidden="true">
          {reaction === "happy" ? "♥" : "!"}
        </span>
      )}
    </button>
  );
}
