export function Wallpaper({ night }: { night: boolean }) {
  return (
    <div aria-hidden className={night ? "scene night" : "scene"}>
      {Array.from({ length: 24 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37) % 99) + "%",
            top: (night ? (i * 17) % 40 : 70 + ((i * 23) % 26)) + "%",
            animationDelay: -i * 0.37 + "s",
          }}
        />
      ))}
    </div>
  );
}
