import { profile } from "../data/portfolio";
import type { Project } from "../types/portfolio";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import Lightbox from "./Lightbox";
export function Info({ p }: { p: Project }) {
  return (
    <div className="info">
      <div className="row">
        {p.tags.map((t) => (
          <span className="chip" key={t}>
            {t}
          </span>
        ))}
      </div>
      <p>{p.description}</p>
      <div className="row">
        <a href={profile.github + "/" + p.repo}>
          <FaGithub />
          Source code
        </a>
        {p.demo && (
          <a href={p.demo}>
            Live demo <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </div>
  );
}
export default function ProjectModal({
  p,
  close,
}: {
  p: Project;
  close: () => void;
}) {
  return (
    <Lightbox
      close={close}
      items={p.images.map((src, i) => ({
        src,
        alt: p.name + " screen " + (i + 1),
      }))}
    >
      <article>
        <h3>{p.name}</h3>
        <ul>
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        {p.challenge && <p>{p.challenge}</p>}
        <Info p={p} />
      </article>
    </Lightbox>
  );
}
