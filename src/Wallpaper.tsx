export function Wallpaper({ night }: { night: boolean }) {
  return <div aria-hidden className={night ? "scene night" : "scene"} />;
}
