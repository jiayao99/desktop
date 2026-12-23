export type App =
  "My Profile" | "My Journal" | "About This PC" | "Resume.pdf" | "Recycle Bin";
export type WindowState = { app: App; hidden: boolean; x: number; y: number };
export type Action =
  | { app: App; type: "show" | "close" | "minimize" }
  | { app: App; type: "move"; x: number; y: number };
export function manage(stack: WindowState[], action: Action): WindowState[] {
  const { app, type } = action;
  const rest = stack.filter((w) => w.app !== app);
  if (type === "close") return rest;
  const existing = stack.find((w) => w.app === app);
  if (type === "show")
    return [
      ...rest,
      existing
        ? { ...existing, hidden: false }
        : { app, x: rest.length * 22, y: rest.length * 18, hidden: false },
    ];
  return stack.map((w) =>
    w.app !== app
      ? w
      : type === "move"
        ? { ...w, x: action.x, y: action.y }
        : { ...w, hidden: true },
  );
}
