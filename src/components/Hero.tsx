import { motion } from "motion/react";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import { profile as p, skills } from "../data/portfolio";
import { Portrait, Socials, Arrow } from "./Shared";
const enter = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.42 },
});
export default function Hero() {
  return (
    <section id="home" className="gray">
      <div className="wrap">
        <motion.div {...enter(0)} className="label">
          Hello There!
        </motion.div>
        <motion.h1 {...enter(0.06)}>
          I'm{" "}
          <em>
            {p.name}
            <svg aria-hidden="true" viewBox="0 0 50 48">
              <path
                d="M5 30L14 4M18 34L40 14M23 44L46 40"
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeWidth="5"
              />
            </svg>
          </em>
        </motion.h1>
        <motion.div {...enter(0.12)} className="subtitle">
          {p.role} based in {p.location}
        </motion.div>
        <div className="stage">
          <aside className="intro">
            <strong aria-hidden="true">“</strong>
            <blockquote>{p.quote}</blockquote>
            <a href={p.github}>
              <FaGithub size={21} />
              GitHub Profile <ArrowUpRight size={17} />
            </a>
            <svg className="scribble" aria-hidden="true" viewBox="0 0 130 65">
              <path
                d="M3 7Q30 61 68 29C93 4 43 0 57 30Q72 60 123 38M101 32l23 6-14 19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </aside>
          <motion.div
            className="visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
          >
            <Portrait />
          </motion.div>
          <aside className="floating">
            <div className="tags">
              {skills.slice(0, 4).map(([name, Icon]) => (
                <span key={name}>
                  <Icon />
                  {name}
                </span>
              ))}
            </div>
            <Socials />
          </aside>
          <div className="actions">
            <a className="btn" href="#projects">
              View Projects <Arrow />
            </a>
            <a href="#contact">Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  );
}
