import { marquee } from "../data/portfolio";
export default function Marquee() {
  return (
    <div className="strip">
      {[0, 1].map((i) => (
        <div key={i} aria-hidden={!!i}>
          {marquee.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      ))}
    </div>
  );
}
