import { testimonials } from "@/data/content";
import Lines from "@/components/Lines";

export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="wrap">
        <div className="sechead reveal">
          <span className="folio">§ In their words</span>
          <h2>
            What people <em>I worked with</em> say.
          </h2>
        </div>

        <div className="quotes stagger ruled">
          {testimonials.map((t) => (
            <figure className="quote" key={t.name}>
              <blockquote>
                <Lines text={t.quote} />
              </blockquote>
              <figcaption className="who">
                <b>{t.name}</b>
                {t.role}
                <br />
                <a href={t.href} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
