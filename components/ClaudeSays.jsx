import { claudeSays } from "@/data/content";
import Lines from "@/components/Lines";

// The one testimonial that is not from a person. It links out to a page that
// Claude wrote, so the section is a pointer and not a copy of that text.
export default function ClaudeSays() {
  return (
    <section id="claude" className="claude">
      <div className="wrap">
        <div className="sechead reveal">
          <span className="folio">{claudeSays.folio}</span>
          <h2>
            Even the AI <em>has an opinion</em>.
          </h2>
        </div>

        <div className="claude-grid reveal">
          <p>
            <Lines text={claudeSays.intro} />
          </p>
          <a
            className="claude-card"
            href={claudeSays.link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="tag">{claudeSays.label}</span>
            <span className="go">
              {claudeSays.link.label} <span className="arw">{claudeSays.link.arw}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
