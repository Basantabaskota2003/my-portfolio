import { services, projects } from "../data/portfolio";
import { Section, Arrow } from "./Shared";
import { useState } from "react";
import { X } from "lucide-react";
export default function Services() {
  const [index, set] = useState(0);
  return (
    <Section
      id="services"
      label="My Specialization"
      title={
        <>
          What I <em>Do</em>
        </>
      }
    >
      {services.map(([name, text, repo], i) => {
        const project = projects.find((p) => p.repo === repo),
          active = i === index;
        return (
          <article
            className={"service " + (active ? "expanded" : "")}
            key={name}
          >
            <h3>
              <button
                aria-expanded={active}
                aria-controls={"service" + i}
                onClick={() => set(active ? -1 : i)}
              >
                <small>0{i + 1}</small>
                {name}
                {active ? (
                  <span className="circle orange">
                    <X />
                  </span>
                ) : (
                  <Arrow />
                )}
              </button>
            </h3>
            <div id={"service" + i} aria-hidden={!active}>
              <div>
                <div className="inside">
                  <div>
                    <p>{text}</p>
                    <div className="row">
                      {project?.tags.map((t) => (
                        <span className="chip" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  {project && (
                    <img
                      src={project.images[0]}
                      alt={project.name}
                      loading="lazy"
                    />
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </Section>
  );
}
