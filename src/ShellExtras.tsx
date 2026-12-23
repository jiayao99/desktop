import { useState, useEffect, useRef } from "react";
import { Contact } from "./Apps";
import { email, repository } from "./content";
export function Messenger({
  open,
  dismiss,
}: {
  open: () => void;
  dismiss: () => void;
}) {
  const [reading, hold] = useState(false);
  useEffect(() => {
    if (!reading) {
      const t = setTimeout(dismiss, 18000);
      return () => clearTimeout(t);
    }
  }, [reading, dismiss]);
  return (
    <div
      className="messenger"
      onPointerEnter={() => hold(true)}
      onPointerLeave={() => hold(false)}
      onFocus={() => hold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) hold(false);
      }}
    >
      <div className="caption">
        ✉　Messenger
        <button aria-label="Dismiss message" onClick={dismiss}>
          ×
        </button>
      </div>
      <Contact compact />
      <p>Welcome! Make yourself at home.</p>
      <div className="actions">
        <button onClick={open}>View Profile</button>
        <a href={"mailto:" + email}>Contact</a>
      </div>
    </div>
  );
}
export function Power({ cancel }: { cancel: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, set] = useState("choose");
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  useEffect(() => {
    if (mode === "sleep") {
      const wake = () => cancel();
      window.addEventListener("keydown", wake);
      return () => window.removeEventListener("keydown", wake);
    }
    if (mode === "choose") return;
    const t = setTimeout(() => {
      if (mode === "restart") location.reload();
      else {
        cancel();
        location.assign(repository);
      }
    }, 2000);
    return () => clearTimeout(t);
  }, [mode, cancel]);
  return (
    <dialog
      ref={dialog}
      aria-label="Power"
      onCancel={cancel}
      className={mode === "choose" ? "power" : "out " + mode}
    >
      {mode === "choose" ? (
        <>
          <h2>Turn off computer</h2>
          <div className="actions">
            <button onClick={() => set("sleep")}>Sleep</button>
            <button onClick={() => set("shutdown")}>Shut Down</button>
            <button onClick={() => set("restart")}>Restart</button>
          </div>
          <button onClick={cancel}>Cancel</button>
        </>
      ) : mode === "sleep" ? (
        <button aria-label="Wake up" onClick={cancel} onPointerMove={cancel} />
      ) : (
        <div>{mode === "restart" ? "Restarting…" : "Shutting down…"}</div>
      )}
    </dialog>
  );
}
