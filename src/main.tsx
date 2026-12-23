import { WangWang } from "./WangWang";
import { Messenger, Power } from "./ShellExtras";
import { useCallback } from "react";
import { createRoot } from "react-dom/client";
import { useEffect, useReducer, useState, type PointerEvent } from "react";
import { manage, type App, type Action } from "./manager";
import { links } from "./content";
import { Apps } from "./Apps";
import { Icon } from "./Icon";
import { Wallpaper } from "./Wallpaper";
import "./style.css";
import "./shell.css";
const shortcuts = [
  "My Profile",

  "Resume.pdf",
  "GitHub",
  "LinkedIn",
  "Paint",
  "About This PC",
  "Recycle Bin",
] as const;
function drag(
  e: PointerEvent<HTMLElement>,
  app: App,
  send: (a: Action) => void,
) {
  if (
    e.button !== 0 ||
    (e.target as HTMLElement).closest("button") ||
    matchMedia("(max-width:700px)").matches
  )
    return;
  const bar = e.currentTarget,
    box = bar.parentElement!,
    area = box.parentElement!;
  const maxX = area.clientWidth - box.offsetWidth,
    maxY = area.clientHeight - box.offsetHeight;
  const left = box.offsetLeft,
    top = box.offsetTop;
  let x = 0,
    y = 0;
  bar.setPointerCapture(e.pointerId);
  box.classList.add("moving");
  bar.onpointermove = (p) => {
    x = Math.max(-left, Math.min(maxX - left, p.clientX - e.clientX));
    y = Math.max(-top, Math.min(maxY - top, p.clientY - e.clientY));
    box.style.transform = "translate3d(" + x + "px," + y + "px,0)";
  };
  bar.onlostpointercapture = () => {
    bar.onpointermove = null;
    box.style.transform = "";
    box.classList.remove("moving");
    send({
      type: "move",
      app,
      x: left + x - maxX * 0.38,
      y: top + y - maxY * 0.46,
    });
  };
}
function Desktop() {
  const [stack, send] = useReducer(manage, []);
  const [message, notify] = useState(true);
  const [pet, toggle] = useState(true);
  const [power, turnOff] = useState(false);
  const dismiss = useCallback(() => notify(false), []);
  const cancel = useCallback(() => turnOff(false), []);
  const active = stack.filter((w) => !w.hidden).at(-1)?.app;
  const show = (app: App) => {
    dismiss();
    send({ app, type: "show" });
  };
  const [menu, setMenu] = useState<
    null | "start" | { left: number; top: number }
  >(null);
  const [now, setNow] = useState(new Date());
  const [override, setOverride] = useState<boolean | null>(null);
  const night = override ?? (now.getHours() < 7 || now.getHours() >= 18);
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (power) return;
        if (menu) setMenu(null);
        else if (message) dismiss();
        else if (active) send({ app: active, type: "close" });
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [menu, active, message, power, dismiss]);
  useEffect(() => {
    if (active)
      document
        .querySelector<HTMLElement>("section.active")
        ?.focus({ preventScroll: true });
  }, [active]);
  function shortcut(name: (typeof shortcuts)[number]) {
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
  const ordered = [...stack].sort(
    (a, b) => shortcuts.indexOf(a.app) - shortcuts.indexOf(b.app),
  );
  const hide = () =>
    stack.forEach((w) => send({ app: w.app, type: "minimize" }));
  return (
    <div
      className="desktop"
      onClick={() => setMenu(null)}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest("section,a,button,dialog"))
          return;
        e.preventDefault();
        setMenu({
          left: Math.max(0, Math.min(innerWidth - 212, e.clientX)),
          top: Math.max(0, Math.min(innerHeight - 350, e.clientY)),
        });
      }}
    >
      <Wallpaper night={night} />
      {pet && <WangWang />}
      {power && <Power cancel={cancel} />}
      {message && (
        <Messenger open={() => show("My Profile")} dismiss={dismiss} />
      )}
      <nav aria-label="Desktop">{shortcuts.map(shortcut)}</nav>
      <main>
        {ordered.map(({ app, hidden, x, y }) => (
          <section
            key={app}
            aria-label={app}
            hidden={hidden}
            className={active === app ? "active" : ""}
            style={{
              zIndex: stack.findIndex((w) => w.app === app) + 1,
              left: `clamp(0px, (100% - var(--w)) * .38 + ${x}px, 100% - var(--w))`,
              top: `clamp(0px, (100% - var(--h)) * .46 + ${y}px, 100% - var(--h))`,
            }}
            onPointerDown={() => {
              if (active !== app) show(app);
            }}
            onFocus={() => {
              if (active !== app) show(app);
            }}
          >
            <header onPointerDown={(e) => drag(e, app, send)}>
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
              <Apps
                app={app}

                close={() => send({ app, type: "close" })}
              />
            </div>
          </section>
        ))}
      </main>
      {menu && (
        <aside style={menu === "start" ? {} : menu}>
          {menu === "start" ? (
            shortcuts.map(shortcut)
          ) : (
            <>
              <button onClick={() => location.reload()}>Refresh</button>
              <button onClick={hide}>Show desktop</button>
              {shortcut("About This PC")}
            </>
          )}
          <button onClick={() => setOverride(!night)}>
            {night ? "☀ Daylight" : "☾ Nightfall"}
          </button>
          {override !== null && (
            <button onClick={() => setOverride(null)}>Follow local time</button>
          )}
          <button onClick={() => toggle(!pet)}>
            {pet ? "Hide" : "Show"} Wang Wang
          </button>
          <a href="./login/">Log off →</a>
          <button onClick={() => turnOff(true)}>⏻ Turn off computer…</button>
        </aside>
      )}
      <footer>
        <button
          className="start"
          aria-expanded={menu === "start"}
          onClick={(e) => {
            e.stopPropagation();
            setMenu(menu === "start" ? null : "start");
          }}
        >
          <b>✦</b> Start
        </button>
        {ordered.map(({ app }) => (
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
        <button
          className="tray"
          aria-label="Messenger"
          onClick={() => notify(!message)}
        >
          ✉
        </button>
        <time>
          {now.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          })}
          <br />
          {now.toLocaleDateString("en-US")}
        </time>
        <button className="peek" aria-label="Show desktop" onClick={hide} />
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<Desktop />);
