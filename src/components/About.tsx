import { profile as p } from "../data/portfolio";
import { Portrait, CV, Arrow } from "./Shared";
export default function About() {
  return (
    <section id="about">
      <div className="wrap split">
        <Portrait about />
        <div>
          <div className="label">About Me</div>
          <h2>
            Who is <em>{p.name}?</em>
          </h2>
          <p>{p.bio}</p>
          <dl>
            {Object.entries({
              Location: p.location,
              Email: p.email,
              Education: p.educationSummary,
              Languages: p.languages,
              Interests: p.interests,
            }).map(
              ([key, value]) =>
                value && (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ),
            )}
          </dl>
          <div className="row">
            <CV />
            <a className="btn" href={p.github}>
              Visit GitHub <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
