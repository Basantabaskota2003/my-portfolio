import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource/dm-serif-display/latin-400-italic.css";
import "./styles/globals.css";
import App from "./App";
import { profile as p } from "./data/portfolio";
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: p.name,
        jobTitle: p.role,
        sameAs: p.github,
        homeLocation: p.location,
      })}
    </script>
    <App />
  </MotionConfig>,
);
