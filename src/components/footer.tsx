import { gmailComposeUrl, personal } from "@/lib/data";
import { ArrowUpRight } from "./icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <div>
          <p className="eyebrow">Have a project in mind?</p>
          <h2>Let’s make something useful.</h2>
        </div>
        <div className="footer-links">
          <a href={gmailComposeUrl} target="_blank" rel="noopener noreferrer">Email <ArrowUpRight /></a>
          <a href={personal.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
        </div>
        <p className="footer-note">© {new Date().getFullYear()} Vikhyat Gupta</p>
      </div>
    </footer>
  );
}
