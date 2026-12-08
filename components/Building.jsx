import { Fragment } from "react";
import { building, hobbies, ventures } from "@/data/content";
import withBold from "@/components/withBold";

export default function Building() {
  return (
    <section id="building" className="ventures">
      <div className="wrap">
        <div className="sechead reveal">
          <span className="folio">§ Selected work · {building.folioCount} projects</span>
          <h2>
            Work I&apos;ve <em>shipped</em>, and how.
          </h2>
        </div>

        <div className="ventures-grid stagger">
          {ventures.map((v) => (
            <div className="venture" key={v.slug}>
              <div className="status">
                <span className="pip" />
                {v.status}
              </div>
              <h3>
                <a href={`/work/${v.slug}`}>{v.name}</a>
              </h3>
              <div className="tag">{v.tag}</div>
              <div className="desc">
                {v.desc.map((line) => (
                  <p key={line}>{withBold(line)}</p>
                ))}
              </div>
              <dl>
                {v.meta.map(([k, val]) => (
                  <Fragment key={k}>
                    <dt>{k}</dt>
                    <dd>{val}</dd>
                  </Fragment>
                ))}
              </dl>
              <div className="venture-links">
                <a className="repo cs-link" href={`/work/${v.slug}`}>
                  Read the case study <span className="arw">→</span>
                </a>
                {v.appStore ? (
                  <a
                    className="repo"
                    href={v.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    App Store <span className="arw">↗</span>
                  </a>
                ) : null}
                {v.playStore ? (
                  <a
                    className="repo"
                    href={v.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google Play <span className="arw">↗</span>
                  </a>
                ) : null}
                {v.live ? (
                  <a
                    className="repo"
                    href={v.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit site <span className="arw">↗</span>
                  </a>
                ) : null}
                {v.repo ? (
                  <a
                    className="repo"
                    href={v.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub <span className="arw">↗</span>
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        <div className="hobbies reveal">
          <span className="folio">Hobby work</span>
          <ul>
            {hobbies.map((h) => (
              <li key={h.name}>
                <h3>{h.name}</h3>
                <div className="hobby-desc">
                  {h.line.map((line) => (
                    <p key={line}>{withBold(line)}</p>
                  ))}
                </div>
                <div className="hobby-links">
                  <a href={h.live} target="_blank" rel="noopener noreferrer">
                    Visit site <span className="arw">↗</span>
                  </a>
                  <a href={h.repo} target="_blank" rel="noopener noreferrer">
                    View on GitHub <span className="arw">↗</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="ventures-foot reveal">
          <a href={building.link.href}>
            {building.link.label} <span className="arw">{building.link.arw}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
