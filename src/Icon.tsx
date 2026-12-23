import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
export function Icon({ name }: { name: string }) {
  if (name === "Paint")
    return (
      <svg aria-hidden viewBox="0 0 48 48">
        <path
          fill="#ffdc89"
          stroke="#593327"
          strokeWidth="2"
          d="M22 4C-4 6 -7 43 22 45C36 45 19 31 32 31C54 31 46 2 22 4Z"
        />
        <circle cx="10" cy="25" r="4" fill="#c53136" />
        <circle cx="15" cy="14" r="4" fill="#2586ed" />
        <circle cx="27" cy="11" r="4" fill="#2c9a36" />
        <path fill="#b95b23" stroke="#411" d="M20 32L44 3L47 5L24 36Z" />
        <path fill="#314268" d="M23 30Q16 28 12 40Q30 39 23 30" />
      </svg>
    );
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
      {name === "Recycle Bin" ? (
        <>
          <path d="M10 13L16 57H48L54 13Z" fill="#ceefff" />
          <ellipse cx="32" cy="13" rx="22" ry="7" fill="#8fc9e7" />
          <path fill="white" d="M18 11L14 5L28 2L33 12L42 4L47 14L34 17Z" />
          <text x="16" y="48" fontSize="30" stroke="none" fill="#168649">
            ♻
          </text>
        </>
      ) : name === "Resume.pdf" ? (
        <>
          <path d="M10 3H40L54 17V60H10Z" fill="white" />
          <path fill="#daeaff" d="M40 3V17H54" />
          <path d="M17 21H36M17 27H45" />
          <rect
            x="5"
            y="34"
            width="49"
            height="22"
            rx="3"
            fill="#d33730"
            stroke="none"
          />
          <text
            x="11"
            y="51"
            fill="white"
            stroke="none"
            fontSize="17"
            fontWeight="bold"
          >
            PDF
          </text>
        </>
      ) : name === "My Journal" ? (
        <>
          <path fill="#ffaf25" d="M3 53V12H23L30 18H56V53Z" />
          <path fill="white" d="M10 46V21H53V46Z" />
          <path fill="#ffdb59" d="M3 54L10 27H62L55 54Z" />
          <path stroke="#fffaaf" d="M11 30H59" />
        </>
      ) : name === "My Profile" ? (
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
