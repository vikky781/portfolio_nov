import { achievements } from "@/lib/data";

export function Achievements() {
  return (
    <section className="content-section recognition-section page-shell" id="recognition" aria-labelledby="recognition-title">
      <div className="section-heading section-heading-compact">
        <div>
          <p className="eyebrow">Selected results</p>
          <h2 id="recognition-title">Recognition</h2>
        </div>
        <p className="section-aside">Competition results and community recognition tied to the work above.</p>
      </div>
      <div className="achievement-grid">
        {achievements.map((achievement) => (
          <article className="achievement-card" key={achievement.label}>
            <p className="achievement-value">{achievement.value}</p>
            <h3>{achievement.label}</h3>
            <p>{achievement.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
