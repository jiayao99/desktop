import { useEffect, useRef, useState, type PointerEvent } from "react";
const palette = [
  "#222038",
  "#834943",
  "#e23f3f",
  "#ff9225",
  "#fee841",
  "#60c650",
  "#17968e",
  "#307ac9",
  "#9e65c9",
  "#ff95b2",
  "#ffffff",
];
export default function Paint() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const history = useRef<ImageData[]>([]);
  const [color, pick] = useState(palette[0]);
  const [undo, enable] = useState(false);
  const previous = useRef<number[] | null>(null);
  function context() {
    return canvas.current!.getContext("2d")!;
  }
  function clear() {
    const c = context();
    c.fillStyle = "white";
    c.fillRect(0, 0, 160, 96);
  }
  useEffect(clear, []);
  function save() {
    const h = history.current;
    h.push(context().getImageData(0, 0, 160, 96));
    if (h.length > 24) h.shift();
    enable(true);
  }
  function draw(e: PointerEvent<HTMLCanvasElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const x = Math.floor(((e.clientX - box.left) * 160) / box.width),
      y = Math.floor(((e.clientY - box.top) * 96) / box.height);
    const [a, b] = previous.current ?? [x, y];
    const n = Math.max(Math.abs(x - a), Math.abs(y - b), 1);
    const c = context();
    c.fillStyle = color;
    for (let i = 0; i <= n; i++)
      c.fillRect(
        Math.round(a + ((x - a) * i) / n),
        Math.round(b + ((y - b) * i) / n),
        2,
        2,
      );
    previous.current = [x, y];
  }
  return (
    <div className="paint">
      <div className="actions">
        <button
          disabled={!undo}
          onClick={() => {
            context().putImageData(history.current.pop()!, 0, 0);
            enable(history.current.length > 0);
          }}
        >
          Undo
        </button>
        <button
          onClick={() => {
            save();
            clear();
          }}
        >
          Clear
        </button>
        <button
          onClick={() => {
            const link = document.createElement("a");
            link.download = "Untitled.png";
            link.href = canvas.current!.toDataURL();
            link.click();
          }}
        >
          Save PNG
        </button>
      </div>
      <canvas
        ref={canvas}
        width={160}
        height={96}
        aria-label="Pixel drawing canvas"
        onPointerDown={(e) => {
          if (!e.isPrimary) return;
          save();
          previous.current = null;
          e.currentTarget.setPointerCapture(e.pointerId);
          draw(e);
        }}
        onPointerMove={(e) => {
          if (e.isPrimary && e.currentTarget.hasPointerCapture(e.pointerId))
            draw(e);
        }}
      />
      <div className="colors">
        {palette.map((c) => (
          <button
            key={c}
            aria-label={"Color " + c}
            style={{ background: c }}
            aria-pressed={color === c}
            onClick={() => pick(c)}
          />
        ))}
      </div>
    </div>
  );
}
