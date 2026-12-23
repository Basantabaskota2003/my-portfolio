import { education, experience } from "../data/portfolio";
import { Section } from "./Shared";
import { GraduationCap, BriefcaseBusiness } from "lucide-react";
export default function Journey() {
  if (!education.length && !experience.length) return null;
  return (
    <Section
      gray
      id="journey"
      label="My Journey"
      title={
        <>
          Education & <em>Experience</em>
        </>
      }
    >
      <div className="cards">
        {(
          [
            ["Education", education, GraduationCap],
            ["Experience", experience, BriefcaseBusiness],
          ] as const
        ).map(([name, list, Icon]) =>
          list.length ? (
            <article key={name}>
              <h3 className="row">
                <span className="circle orange">
                  <Icon />
                </span>
                {name}
              </h3>
              {list.map((e) => (
                <div key={e.title}>
                  <small className="chip">{e.date}</small>
                  <h4>{e.title}</h4>
                  {[e.organization, e.field, e.type]
                    .filter(Boolean)
                    .join(" · ")}
                  <p>{e.description}</p>
                </div>
              ))}
            </article>
          ) : null,
        )}
      </div>
    </Section>
  );
}
