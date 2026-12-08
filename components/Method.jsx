import Link from "next/link";
import { method } from "@/data/content";

export default function Method() {
  return (
    <section id="method" className="credo">
      <div className="wrap">
        <div className="sechead reveal">
          <span className="folio">{method.folio}</span>
          <h2>
            How a project <em>runs</em>.
          </h2>
        </div>

        <p className="intro reveal">{method.intro}</p>

        <div className="laws steps stagger ruled">
          {method.steps.map((step) => (
            <div className="law" key={step.no}>
              <div className="no">{step.no}</div>
              <h3>{step.h}</h3>
              <p>{step.p}</p>
              {step.example && (
                <p>
                  <Link className="example" href={step.example.href}>
                    {step.example.label}
                  </Link>
                </p>
              )}
              <div className="get">
                <span className="no">What you get</span>
                {step.get}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
