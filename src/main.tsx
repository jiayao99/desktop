import { createRoot } from "react-dom/client";
import { useEffect, useReducer, useState } from "react";
import { manage, type App } from "./manager";
import { links } from "./content";
import { Apps } from "./Apps";
import { Icon } from "./Icon";
import { Wallpaper } from "./Wallpaper";
import "./style.css";
const shortcuts = [
  "My Experience",
  "My Projects",
  "GitHub",
  "LinkedIn",
  "About Me",
] as const;
function Clock() {
  const [now, set] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => set(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <time>
      {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
      <br />
      {now.toLocaleDateString("en-US")}
    </time>
  );
}
function Desktop() {
  const [stack, send] = useReducer(manage, [
    { app: "Welcome", hidden: false, x: 0, y: 0 },
  ]);
  const active = stack.filter((w) => !w.hidden).at(-1)?.app;
  const show = (app: App) => send({ app, type: "show" });
  const [menu, setMenu] = useState(false);
  function shortcut(name: (typeof shortcuts)[number] | "Welcome") {
    const label = (
      <>
        <Icon name={name} />
        {name}
      </>
    );
    return name === "GitHub" || name === "LinkedIn" ? (
      <a key={name} target="_blank" rel="noreferrer" href={links[name]}>
        {label}
      </a>
    ) : (
      <button key={name} onClick={() => show(name)}>
        {label}
      </button>
    );
  }
  return (
    <div
      className="desktop"
      onClick={() => setMenu(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (menu) setMenu(false);
          else if (active) send({ app: active, type: "close" });
        }
      }}
    >
      <Wallpaper />
      <nav aria-label="Desktop">{shortcuts.map(shortcut)}</nav>
      <main>
        {stack.map(({ app, hidden, x, y }) => (
          <section
            inert={active !== app && innerWidth <= 700}
            key={app}
            aria-label={app}
            hidden={hidden}
            className={active === app ? "active" : ""}
            style={{
              left: `clamp(0px, 50% - var(--w)/2 + ${x}px, 100% - var(--w))`,
              top: `clamp(0px, 50% - var(--h)/2 + ${y}px, 100% - var(--h))`,
            }}
            onPointerDown={() => {
              if (active !== app) show(app);
            }}
            onFocus={() => {
              if (active !== app) show(app);
            }}
          >
            <header
              onPointerDown={(e) => {
                if (
                  (e.target as HTMLElement).closest("button") ||
                  innerWidth <= 700
                )
                  return;
                const bar = e.currentTarget,
                  box = bar.parentElement!,
                  area = box.parentElement!;
                const dx =
                  box.offsetLeft -
                  (area.clientWidth - box.offsetWidth) / 2 -
                  e.clientX;
                const dy =
                  box.offsetTop -
                  (area.clientHeight - box.offsetHeight) / 2 -
                  e.clientY;
                bar.setPointerCapture(e.pointerId);
                bar.onpointermove = (p) => {
                  if (bar.hasPointerCapture(p.pointerId))
                    send({
                      app,
                      type: "move",
                      x: dx + p.clientX,
                      y: dy + p.clientY,
                    });
                };
              }}
            >
              <Icon name={app} />
              {app}
              <button
                aria-label={"Minimize " + app}
                onClick={() => send({ app, type: "minimize" })}
              >
                −
              </button>
              <button
                aria-label={"Close " + app}
                onClick={() => send({ app, type: "close" })}
              >
                ×
              </button>
            </header>
            <div className="pane">
              <div className="inside">
                <Apps app={app} show={show} />
              </div>
            </div>
          </section>
        ))}
      </main>
      {menu && (
        <aside>
          {shortcut("Welcome")}
          {shortcuts.map(shortcut)}
        </aside>
      )}
      <footer>
        <button
          className="start"
          aria-expanded={menu}
          onClick={(e) => {
            e.stopPropagation();
            setMenu(!menu);
          }}
        >
          <b>✦</b> Start
        </button>
        {[...stack]
          .sort((a, b) => a.app.localeCompare(b.app))
          .map(({ app }) => (
            <button
              className="task"
              key={app}
              aria-label={app}
              aria-pressed={app === active}
              onClick={() =>
                send({ app, type: app === active ? "minimize" : "show" })
              }
            >
              <Icon name={app} />
              <span>{app}</span>
            </button>
          ))}
        <Clock />
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<Desktop />);
