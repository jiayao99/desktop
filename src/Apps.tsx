import { lazy, Suspense, useState } from "react";
import { Icon } from "./Icon";
import type { App } from "./manager";
import { repository, links, email, deleted } from "./content";
const Paint = lazy(() => import("./Paint"));
export function Contact({ compact = false }: { compact?: boolean }) {
  return (
    <div className="identity">
      <img className="avatar" alt="" src="./portrait.png" />
      <div>
        <h1>Jiayao Li</h1>Software Engineer · eBay
        {!compact && <div className="presence">San Francisco Bay Area</div>}
      </div>
    </div>
  );
}
export function Apps({ app, close }: { app: App; close: () => void }) {
  switch (app) {
    case "My Profile":
      return (
        <>
          <Contact />
          <div className="actions">
            <a href={"mailto:" + email}>Email</a>
            {Object.entries(links).map(([label, url]) => (
              <a key={label} target="_blank" rel="noreferrer" href={url}>
                <Icon name={label} />
                {label}
              </a>
            ))}
          </div>
          <article className="profile">
            <h2>Experience</h2>
            <p>
              <small>2024 – Present</small>
              <b>eBay Ads</b>
              <br />
              Software Engineer
              <br />I build tools for sellers to manage advertising campaigns,
              from TypeScript interfaces to Node.js APIs.
            </p>
            <p>
              <small>2021 – 2022</small>
              <b>NIO</b>
              <br />
              Software Engineer Intern · Test automation
            </p>
            <p>
              <small>2020 – 2021</small>
              <b>Resurface Labs</b>
              <br />
              Full Stack Developer Intern · API visualization
            </p>
            <h2>Education</h2>
            <p>
              <small>2023</small>
              <b>San José State University</b>
              <br />
              M.S. Artificial Intelligence
            </p>
            <p>
              <small>2021</small>
              <b>University of Colorado Boulder</b>
              <br />
              B.S. Computer Science
            </p>
          </article>
        </>
      );
    case "Paint":
      return (
        <Suspense fallback="Opening…">
          <Paint />
        </Suspense>
      );
    case "About This PC":
      return <SystemInfo />;
    case "Resume.pdf":
      return (
        <article>
          <h2>⚠ Access Denied</h2>
          <p>
            You do not have permission to open this file. Please contact the
            owner for a copy.
          </p>
          <a href={"mailto:" + email + "?subject=Resume%20request"}>{email}</a>
          <div className="actions">
            <button onClick={close}>OK</button>
          </div>
        </article>
      );
    case "Recycle Bin":
      return (
        <>
          <div className="listhead">Name</div>
          {deleted.map((file) => (
            <div className="file" key={file}>
              <Icon name={file.endsWith("pdf") ? "Resume.pdf" : "My Journal"} />
              {file}
            </div>
          ))}
          <div className="listhead">{deleted.length} items</div>
        </>
      );
  }
}
function SystemInfo() {
  const [checks, run] = useState(0);
  const results = [
    "",
    "Mouse detected. Dog investigating.",
    "Keyboard test passed. No crumbs detected.",
    "Recycle Bin healthy. Résumé count increasing.",
    "All systems operational. Go play outside.",
  ];
  return (
    <article className="system">
      <div>
        <Icon name="About This PC" />
        <div>
          <h2>Jiayao’s PC</h2>Home Edition · Service Pack 1
        </div>
      </div>
      <dl>
        <dt>Registered to</dt>
        <dd>Jiayao Li</dd>
        <dt>Processor</dt>
        <dd>Dual Core · Work / Play</dd>
        <dt>Memory</dt>
        <dd>Enough for one more tab</dd>
        <dt>Watchdog</dt>
        <dd>旺旺 · Pomeranian</dd>
      </dl>
      <p role="status">{results[checks]}</p>
      <div className="actions">
        <button onClick={() => run((checks % 4) + 1)}>Run diagnostics</button>
        <a href={repository} target="_blank" rel="noreferrer">
          Source code ↗
        </a>
      </div>
    </article>
  );
}
