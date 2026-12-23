import { useState } from "react";
import { projects, profile } from "../data/portfolio";
import type { Project } from "../types/portfolio";
import { Section, Arrow } from "./Shared";
import ProjectModal, { Info } from "./ProjectModal";
export function Filters({
  options,
  current,
  change,
}: {
  options: string[];
  current: string;
  change: (v: string) => void;
}) {
  return (
    <div className="row filters">
      {["All", ...new Set(options)].map((t) => (
        <button key={t} aria-pressed={current === t} onClick={() => change(t)}>
          {t}
        </button>
      ))}
    </div>
  );
}
export default function Projects() {
  const [filter, change] = useState("All"),
    [selected, set] = useState<Project>();
  return (
    <Section
      id="projects"
      label="My Portfolio"
      title={
        <>
          Selected <em>Projects</em>
        </>
      }
    >
      <Filters
        options={projects
          .flatMap((p) => p.tags)
          .filter((t) => !projects.every((p) => p.tags.includes(t)))}
        current={filter}
        change={change}
      />
      <div className="grid md:grid-cols-2 gap-10">
        {projects
          .filter((p) => filter === "All" || p.tags.includes(filter))
          .map((p) => (
            <article key={p.repo}>
              <button className="project" onClick={() => set(p)}>
                <span className="frame">
                  <img loading="lazy" src={p.images[0]} alt="" />
                </span>
                <span className="title">
                  {p.name}
                  <Arrow />
                </span>
              </button>
              <Info p={p} />
            </article>
          ))}
      </div>
      <a className="btn mt-12" href={profile.github + "?tab=repositories"}>
        View All on GitHub <Arrow />
      </a>
      {selected && <ProjectModal p={selected} close={() => set(undefined)} />}
    </Section>
  );
}
