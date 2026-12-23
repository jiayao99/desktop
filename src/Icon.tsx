import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
export function Icon({ name }: { name: string }) {
  if (name === "GitHub" || name === "LinkedIn") {
    const [w, h, , , path] = (name === "GitHub" ? faGithub : faLinkedin).icon;
    return (
      <svg
        aria-hidden
        viewBox={`0 0 ${w} ${h}`}
        style={{
          background: "white",
          borderRadius: name === "GitHub" ? "100%" : "16%",
        }}
      >
        <path
          fill={name === "GitHub" ? "#16243b" : "#0868bd"}
          d={String(path)}
        />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      stroke="#153964"
      strokeWidth="2.5"
      strokeLinejoin="round"
    >
      {name === "My Experience" ? (
        <>
          <rect
            x="21"
            y="9"
            width="22"
            height="14"
            rx="4"
            fill="none"
            strokeWidth="5"
          />
          <rect x="4" y="17" width="56" height="38" rx="5" fill="#bc6338" />
          <path d="M4 34V19H60V34L32 39Z" fill="#ffa954" />
          <path stroke="#ffe192" d="M7 22H57" />
          <rect x="26" y="32" width="12" height="11" rx="2" fill="#ffdf58" />
        </>
      ) : name === "My Projects" ? (
        <>
          <path fill="#ffaf25" d="M3 53V12H23L30 18H56V53Z" />
          <path fill="white" d="M10 46V21H53V46Z" />
          <path fill="#ffdb59" d="M3 54L10 27H62L55 54Z" />
          <path stroke="#fffaaf" d="M11 30H59" />
        </>
      ) : name === "About Me" ? (
        <>
          <path d="M9 57Q8 33 32 33T55 57Z" fill="#469afa" />
          <circle cx="32" cy="22" r="16" fill="#ffcf93" />
          <path fill="#563d48" d="M16 24Q12 4 32 5T48 23L36 15Q32 22 16 24Z" />
          <path d="M26 24v4m12-4v4" />
        </>
      ) : (
        <>
          <path fill="#b2cadd" d="M26 40H38L41 54H23Z" />
          <rect fill="#e8f6ff" x="5" y="7" width="54" height="39" rx="5" />
          <rect x="10" y="12" width="44" height="28" rx="2" fill="#42caff" />
          <path d="M23 20v6m18-6v6m-13 2q4 6 8 0M16 55h32" />
        </>
      )}
    </svg>
  );
}
export function Mascot() {
  return (
    <svg
      className="mascot"
      aria-hidden
      viewBox="0 0 100 68"
      shapeRendering="crispEdges"
    >
      <ellipse fill="#dbeaff" cx="50" cy="61" rx="34" ry="4" />
      <g stroke="#203d69" strokeWidth="2" fill="#bad2ef">
        <path d="M26 7H74V10H77V44H74V48H26V45H23V10H26Z" fill="#f3f9ff" />
        <path d="M23 41H77V45H74V48H26V45H23Z" />
        <path d="M29 13H71V39H29Z" fill="#137bbf" />
        <path d="M26 48H74V51H78V59H22V51H26Z" />
      </g>
      <path fill="#44cfff" d="M31 17H69V37H31Z" />
      <path fill="#8ceaff" d="M31 17H48L31 34ZM53 17H58L38 37H33Z" />
      <path
        stroke="#122e56"
        strokeWidth="3"
        d="M41 22V28M59 22V28M45 28V30H47V32H53V30H55V28M57 54H71"
      />
      <path stroke="#ff9caf" strokeWidth="3" d="M35 30H41M59 30H65" />
      <path stroke="#14ae7f" strokeWidth="3" d="M29 54H34" />
      {[
        [12, 23],
        [87, 12],
        [91, 38],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={`translate(${x} ${y})`}
          fill="#ffce39"
          stroke="#ed9420"
          d="M0 -6L2 -2L6 0L2 2L0 6L-2 2L-6 0L-2 -2Z"
        />
      ))}
    </svg>
  );
}
