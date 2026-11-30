import { gmailComposeUrl } from "@/lib/data";
import { ArrowUpRight } from "./icons";

const links = [
  { href: "#work", label: "Work" },
  { href: "#open-source", label: "Open source" },
  { href: "#recognition", label: "Recognition" },
  { href: "#toolkit", label: "Toolkit" },
];

export function Navbar() {
  return (
    <header className="site-header">
      <div className="site-header-inner page-shell">
        <a className="wordmark" href="#top" aria-label="Vikhyat Gupta, home">
          <span className="wordmark-mark" aria-hidden="true">VG</span>
          <span>Vikhyat Gupta</span>
        </a>
        <nav className="primary-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <a className="header-contact" href={gmailComposeUrl} target="_blank" rel="noopener noreferrer">
          Say hello <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
