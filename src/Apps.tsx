import { useState } from "react";
import { Icon } from "./Icon";
import type { App } from "./manager";
import { journal, links, email, deleted } from "./content";
export function Apps({
  app,
  show,
  close,
}: {
  app: App;
  show: (a: App) => void;
  close: () => void;
}) {
  const [tab, set] = useState(0);
  switch (app) {
    case "My Profile":
      return (
        <>
          <div className="identity">
            <img
              className="avatar"
              alt="Jiayao by the campfire"
              src="./portrait.png"
            />
            <div>
              <h1>Jiayao Li</h1>
              <div className="role">Full-stack Software Engineer</div>
              <div className="presence">
                <i /> eBay Ads
              </div>
            </div>
          </div>
          <div className="tabs">
            {["Personal", "Favorites", "Toolbox"].map((label, i) => (
              <button
                key={label}
                aria-pressed={i === tab}
                onClick={() => set(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="bio">
            {
              [
                "At seven, I wanted to know what every button on the computer did. These days I get to decide what some of them do.",
                "Places I keep coming back to in my head: Shanghai, Boulder, Yosemite, Highway 1 and San Francisco. Favorite game: Stardew Valley.",
                "TypeScript and React for interfaces, Node.js and Java for services, Python for the things I’d rather do just once.",
              ][tab]
            }
          </div>
          <div className="actions">
            <button onClick={() => show("My Journal")}>
              <Icon name="My Journal" />
              My Journal
            </button>
            <a href={"mailto:" + email}>✉ Email me</a>
          </div>
        </>
      );
    case "My Journal":
      return (
        <article className="journal">
          {journal.map(([year, title, copy]) => (
            <div key={title}>
              <small>{year}</small>
              <strong>{title}</strong>
              <p>{copy}</p>
            </div>
          ))}
        </article>
      );
    case "About This PC":
      return (
        <article>
          <h2>For my seven-year-old self</h2>
          <p>
            This website is the project. I wanted to build a computer I would
            have loved exploring as a kid.
          </p>
          <p>
            I grew up poking around menus, changing settings and playing games.
            Somewhere along the way, wanting to know how those things worked
            turned into a career building software.
          </p>
          <p>
            I borrowed the glass and glossy buttons from the early Vista days,
            the profile from old instant messengers and the campsite from my
            love of Yosemite and pixel art.
          </p>
          <a href={links.GitHub + "/desktop"} target="_blank" rel="noreferrer">
            View this desktop’s source code ↗
          </a>
        </article>
      );
    case "Resume.pdf":
      return (
        <article>
          <h2>⚠ File too final to open</h2>
          <p>
            There are several final versions in the Recycle Bin. For the current
            copy, please email Jiayao.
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
          <div className="listhead">
            {deleted.length} items · 4 final drafts
          </div>
        </>
      );
  }
}
