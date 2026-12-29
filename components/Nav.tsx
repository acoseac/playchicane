import Link from "next/link";

const links = [
  { href: "/how-it-plays/", label: "The game" },
  { href: "/teams/", label: "Teams" },
  { href: "/circuits/", label: "Circuits" },
  { href: "/guides/", label: "Guides" },
  { href: "/support/", label: "Support" },
];

export function Sectors() {
  return (
    <span className="sectors" aria-hidden>
      <i />
      <i />
      <i />
    </span>
  );
}

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="mark" aria-label="Chicane, home">
          <b>Chicane</b>
          <Sectors />
        </Link>
        <nav aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
