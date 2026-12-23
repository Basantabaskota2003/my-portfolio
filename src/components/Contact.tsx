import { profile as p } from "../data/portfolio";
import { Socials, Arrow, CV, Section } from "./Shared";
import { useState } from "react";
export default function Contact() {
  const [copy, set] = useState("Copy email");
  return (
    <Section
      id="contact"
      label="Contact Me"
      title={
        <>
          Let's Build Something <em>Together.</em>
        </>
      }
    >
      <p>
        Have a project in mind or simply want to connect? I'd love to hear from
        you.
      </p>
      <div className="row justify-center my-6">
        {p.email ? (
          <>
            <a className="btn" href={"mailto:" + p.email}>
              {p.email}
              <Arrow />
            </a>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(p.email);
                  set("Copied!");
                } catch {
                  set("Select the address to copy manually");
                }
              }}
              aria-live="polite"
            >
              {copy}
            </button>
          </>
        ) : (
          <a className="btn" href={p.github}>
            Connect on GitHub <Arrow />
          </a>
        )}
        {p.phone && <a href={"tel:" + p.phone}>{p.phone}</a>}
        <CV />
      </div>
      <div className="row justify-center">
        <Socials />
        {p.location}
      </div>
    </Section>
  );
}
