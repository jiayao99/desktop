import { useEffect, useRef } from "react";
export function Wallpaper() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    let seed = 183;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const rect = (
      x: number,
      y: number,
      w: number,
      h: number,
      color: string,
    ) => {
      c.fillStyle = color;
      c.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
    };
    const fade = (y: number, end: number, a: string, b: string) => {
      const g = c.createLinearGradient(0, y, 0, end);
      g.addColorStop(0, a);
      g.addColorStop(1, b);
      c.fillStyle = g;
      c.fillRect(0, y, 800, end - y);
    };
    fade(0, 305, "#3289ef", "#bffaff");
    for (let i = 0; i < 140; i++)
      rect(rand() * 800, rand() * 200, 1, 1, "#ffffff80");
    function cloud(x: number, y: number, s: number) {
      for (let i = 0; i < 24; i++) {
        const dx = (rand() - 0.5) * s;
        const r = (0.04 + rand() * 0.13) * s * (1 - Math.abs(dx / s));
        for (let j = -r; j <= r; j++) {
          const h = Math.sqrt(r * r - j * j);
          rect(x + dx + j, y - h, 1, h + 1, "#fffdf5");
        }
      }
      for (let j = 0; j < 18; j++)
        rect(
          x + (rand() - 0.65) * s,
          y + rand() * 6,
          rand() * s * 0.32,
          1,
          "#ffffffad",
        );
    }
    cloud(146, 85, 142);
    cloud(640, 60, 115);
    cloud(730, 167, 230);
    cloud(75, 187, 230);
    cloud(410, 121, 200);
    for (let layer = 0; layer < 3; layer++) {
      let rough = 0;
      for (let x = 0; x < 800; x++) {
        rough = rough * 0.94 + rand() * 2 - 1;
        const y =
          228 +
          layer * 31 +
          30 * Math.sin(x * 0.024 + layer * 2) +
          12 * Math.cos(x * 0.052) +
          rough * 2;
        rect(x, y, 1, 350 - y, ["#87c5ed", "#519dd4", "#287fa9"][layer]);
        if (layer === 2) rect(x, y - rand() * 6, 1, 8, "#287fa9");
      }
    }
    fade(317, 450, "#8be6ed", "#258bd4");
    for (let j = 0; j < 850; j++)
      rect(rand() * 800, 318 + rand() * 109, rand() * 17, 1, "#ffffff65");
    function pine(x: number, y: number, h: number, color: string) {
      rect(x - 1, y - h, 2, h, color);
      for (let i = 1; i < h * 0.93; i++) {
        const w =
          i * 0.18 * (0.65 + (i % (h * 0.18)) / (h * 0.32)) + rand() * 1.5;
        rect(x - w, y - h + i, w * 2, 1, color);
      }
    }
    for (let l = 0; l < 3; l++) {
      for (let x = 0; x < 800; x++) {
        const y =
          355 +
          l * 43 +
          21 * Math.sin(x * 0.012 + l * 2) -
          Math.pow(Math.abs(x - 400) / 400, 3) * (45 - l * 12);
        const color = ["#147c82", "#49ac69", "#92d84b"][l];
        if (l < 2 && rand() < 0.27)
          pine(
            x,
            y + 4,
            8 + rand() * Math.pow(Math.abs(x - 400) / 400, 3) * 115,
            color,
          );
        rect(x, y, 1, 500 - y, color);
        if (l === 2) {
          for (let j = 0; j < 6; j++) {
            const v = y + rand() * (500 - y);
            rect(x, v, rand() * 4, 2, rand() < 0.5 ? "#bce852" : "#60bf48");
            if (rand() < 0.045) {
              rect(x, v - 5, 1, 6, "#378e46");
              rect(x - 1, v - 6, 4, 2, rand() < 0.5 ? "#fffdf2" : "#ffbc43");
            }
          }
        }
      }
    }
  }, []);
  return <canvas aria-hidden ref={ref} width="800" height="500" />;
}
