import { systems, mainSystem, otherSystems } from "@/data/content";
import Lines from "@/components/Lines";
import withBold from "@/components/withBold";

// The system-design showcase: one main system in detail, then the others.
export default function Systems() {
  return (
    <section id="systems" className="systems">
      <div className="wrap">
        <div className="sechead reveal">
          <span className="folio">{systems.folio}</span>
          <h2>
            Systems I have built and <em>kept running</em>.
          </h2>
        </div>

        <p className="intro reveal"><Lines text={systems.intro} /></p>

        <div className="mainsys reveal">
          <div className="mainsys-head">
            <h3>{mainSystem.name}</h3>
            <span>{mainSystem.status}</span>
          </div>

          <dl className="sys-stats">
            {mainSystem.stats.map(([n, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>

          <ol className="sys-flow">
            {mainSystem.flow.map(([part, detail]) => (
              <li key={part}>
                <b>{part}</b>
                <span>{detail}</span>
              </li>
            ))}
          </ol>

          <p className="sys-label">Outside services</p>
          <ul className="sys-outside">
            {mainSystem.outside.map(([part, detail]) => (
              <li key={part}>
                <b>{part}</b>
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          <dl className="sys-decisions">
            {mainSystem.decisions.map(([topic, text]) => (
              <div key={topic}>
                <dt>{topic}</dt>
                <dd>{withBold(text)}</dd>
              </div>
            ))}
          </dl>

          <a className="now-link" href={`/work/${mainSystem.slug}`}>
            The full case study <span className="arw">→</span>
          </a>
        </div>

        <div className="sys-others reveal">
          <p className="sys-label">Also designed</p>
          <ul>
            {otherSystems.map((o) => (
              <li key={o.slug}>
                <a href={`/work/${o.slug}`}>
                  <b>{o.name}</b>
                  <span>{o.line}</span>
                  <span className="arw" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
