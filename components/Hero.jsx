import { hero, site, cta } from "@/data/content";
import CtaButton from "@/components/CtaButton";
import Lines from "@/components/Lines";

export default function Hero() {
  return (
    <div className="hero">
      <div className="wrap stagger">
        <div className="kicker">
          <span className="eyebrow">{hero.eyebrowLeft}</span>
          <span className="eyebrow accent">{hero.eyebrowRight}</span>
        </div>

        <h1>
          The code is cheap now. <em>Judgment isn&apos;t</em>.
        </h1>

        <p className="lede"><Lines text={hero.lede} /></p>

        <div className="cta">
          <div className="cta-row">
            <CtaButton item={cta.book} variant="primary" />
            <CtaButton item={cta.services} variant="ghost" />
          </div>
          <p className="cta-note"><Lines text={cta.heroNote} /></p>
        </div>

        <div className="figures ruled">
          {hero.figures.map((f) => (
            <div className="fig" key={f.n}>
              <div className="n">
                <span>{f.n}</span>
              </div>
              <div className="l">
                {f.lines.map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < f.lines.length - 1 ? <br /> : null}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="nowline">
          {hero.rows.map((row) => (
            <div className="row" key={row.title}>
              <b>{row.title}</b>
              {row.links.map((item, i) => (
                <span key={item.label}>
                  <a
                    href={item.href}
                    {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    {item.label}
                  </a>
                  {i < row.links.length - 1 ? " · " : ""}
                </span>
              ))}
            </div>
          ))}
          <div className="row">
            <b>Developer account</b>
            <a
              className="ghlink"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/raghavg27 <span className="arw">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
