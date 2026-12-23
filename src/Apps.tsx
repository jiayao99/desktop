import { Icon, Mascot } from "./Icon";
import type { App } from "./manager";
import { experience, links, projects } from "./content";
export function Apps({ app, show }: { app: App; show: (a: App) => void }) {
  const action = (a: App) => (
    <button className="action" onClick={() => show(a)}>
      <Icon name={a} />
      {a}
    </button>
  );
  switch (app) {
    case "Welcome":
      return (
        <>
          <Mascot />
          <h1>
            Hi, I’m <span>Jiayao Li</span>!
          </h1>
          <p>Full-stack software engineer</p>
          <div className="actions">
            {action("My Experience")}
            {action("My Projects")}
          </div>
        </>
      );
    case "My Experience":
      return (
        <>
          <Icon name={app} />
          <h2>My Experience</h2>
          <article>
            <strong>Full-Stack Software Engineer · eBay Ads</strong>
            <p>{experience}</p>
          </article>
          {action("My Projects")}
        </>
      );
    case "My Projects":
      return (
        <>
          <Icon name={app} />
          <h2>My Projects</h2>
          {projects.map(({ title, text, repo }) => (
            <article key={repo}>
              <a
                href={links.GitHub + "/" + repo}
                target="_blank"
                rel="noreferrer"
              >
                <strong>{title} ↗</strong>
              </a>
              <p>{text}</p>
            </article>
          ))}
        </>
      );
    case "About Me":
      return (
        <>
          <Icon name={app} />
          <h2>About Jiayao</h2>
          <p>
            I am a full-stack software engineer with experience at eBay. I built
            this desktop as a nod to Windows Vista and early QQ.
          </p>
          <div className="actions">
            {Object.entries(links).map(
              ([name, url]) =>
                url && (
                  <a key={name} href={url} target="_blank" rel="noreferrer">
                    {name} ↗
                  </a>
                ),
            )}
          </div>
        </>
      );
  }
}
