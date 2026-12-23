import { useState } from "react";
import { photos } from "../data/portfolio";
import { Images } from "lucide-react";
import Lightbox from "./Lightbox";
import { Section } from "./Shared";
import { Filters } from "./Projects";
export default function Gallery() {
  const [category, set] = useState("All"),
    [count, limit] = useState(8),
    [index, view] = useState(-1);
  const items = photos.filter(
    (p) => category === "All" || p.category === category,
  );
  return (
    <Section
      id="gallery"
      gray
      label="Beyond Work"
      title={
        <>
          Life Through <em>My Lens</em>
        </>
      }
    >
      {photos.length ? (
        <>
          <Filters
            current={category}
            options={photos.flatMap((p) => (p.category ? [p.category] : []))}
            change={(v) => {
              set(v);
              limit(8);
            }}
          />
          <div className="columns-2 md:columns-3 gap-4">
            {items.slice(0, count).map((p, i) => (
              <button className="photo" key={p.src} onClick={() => view(i)}>
                <img loading="lazy" src={p.src} alt={p.alt} />
                {p.caption && <span>{p.caption}</span>}
              </button>
            ))}
          </div>
          {count < items.length && (
            <button className="btn" onClick={() => limit(count + 8)}>
              Load more
            </button>
          )}
          {index >= 0 && (
            <Lightbox items={items} start={index} close={() => view(-1)} />
          )}
        </>
      ) : (
        <div className="empty">
          <Images size={38} />
          <p>Personal photos coming soon.</p>
        </div>
      )}
    </Section>
  );
}
