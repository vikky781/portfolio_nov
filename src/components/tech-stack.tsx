import { skills } from "@/lib/data";

export function TechStack() {
  return (
    <section className="content-section toolkit-section" id="toolkit" aria-labelledby="toolkit-title">
      <div className="page-shell">
        <div className="section-heading section-heading-compact">
          <div>
            <p className="eyebrow">Tools used in the work</p>
            <h2 id="toolkit-title">Toolkit</h2>
          </div>
          <p className="section-aside">A focused set of languages, systems, and tools from the projects.</p>
        </div>
        <div className="skill-grid">
          {skills.map((skill) => (
            <div className="skill-group" key={skill.group}>
              <h3>{skill.group}</h3>
              <ul className="tag-list">
                {skill.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
