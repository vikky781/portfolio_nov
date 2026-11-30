import { openSource } from "@/lib/data";
import { ArrowUpRight } from "./icons";

export function OpenSource() {
  return (
    <section className="content-section open-source-section" id="open-source" aria-labelledby="open-source-title">
      <div className="page-shell">
        <div className="section-heading section-heading-compact">
          <div>
            <p className="eyebrow">Working in the open</p>
            <h2 id="open-source-title">Open source</h2>
          </div>
          <p className="section-aside">Small fixes that make projects easier to install, understand, and contribute to.</p>
        </div>
        <div className="contribution-list">
          {openSource.map((item) => (
            <article className="contribution-row" key={item.title}>
              <div className="contribution-heading">
                <span className="contribution-mark" aria-hidden="true">↗</span>
                <h3>{item.title}</h3>
              </div>
              <p>{item.description}</p>
              <div className="contribution-links">
                {item.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {link.label} <ArrowUpRight />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
