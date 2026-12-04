import { roles } from "@/data/content";

export default function Record() {
  return (
    <section id="record">
      <div className="wrap">
        <div className="sechead reveal">
          <span className="folio">§ The record</span>
          <h2>
            Where I have <em>engineered</em>.
          </h2>
        </div>

        <div className="record stagger">
          {roles.map((r) => (
            <article className="role" key={r.co}>
              <div className="co">{r.co}</div>
              <p>{r.line}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
