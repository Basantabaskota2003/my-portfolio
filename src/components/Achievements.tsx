import { achievements } from "../data/portfolio";
import { Section } from "./Shared";
import { useState } from "react";
import Lightbox from "./Lightbox";
import type { Photo } from "../types/portfolio";
export default function Achievements() {
  const [photo, set] = useState<Photo>();
  return achievements.length ? (
    <Section
      id="achievements"
      label="Milestones"
      title={
        <>
          Achievements & <em>Certifications</em>
        </>
      }
    >
      <div className="cards">
        {achievements.map((e) => (
          <article key={e.title}>
            {e.image && (
              <button onClick={() => set({ src: e.image!, alt: e.title })}>
                <img loading="lazy" src={e.image} alt={e.title} />
              </button>
            )}
            <h3>{e.title}</h3>
            {e.organization} · {e.date}
            <p>{e.description}</p>
            {e.verification && (
              <a href={e.verification}>Verify certificate ↗</a>
            )}
          </article>
        ))}
      </div>
      {photo && <Lightbox items={[photo]} close={() => set(undefined)} />}
    </Section>
  ) : null;
}
