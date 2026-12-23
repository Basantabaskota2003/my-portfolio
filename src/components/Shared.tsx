import { profile as p, socials, navigation } from "../data/portfolio";
import { ArrowUpRight, Download } from "lucide-react";
import type { ReactNode } from "react";
import { motion } from "motion/react";
export function Brand({ full = false }) {
  return (
    <a href="#home" className="brand">
      <img src="favicon.svg" alt="" width="42" />
      {full ? p.name : p.display}
      <span>.</span>
    </a>
  );
}
export function Links({
  active = "",
  close,
}: {
  active?: string;
  close?: () => void;
}) {
  return (
    <>
      {navigation.map((n) => (
        <a
          key={n}
          onClick={close}
          aria-current={active === n.toLowerCase() ? "location" : undefined}
          href={"#" + n.toLowerCase()}
        >
          {n}
        </a>
      ))}
    </>
  );
}
export function Socials() {
  return (
    <div className="row">
      {socials.map(([name, url, Icon]) => (
        <a key={name} className="circle" aria-label={name} href={url}>
          <Icon size={21} />
        </a>
      ))}
    </div>
  );
}
export function CV() {
  return p.resume ? (
    <a className="btn" download href={p.resume}>
      Download CV <Download size={18} style={{ marginRight: 12 }} />
    </a>
  ) : null;
}
export function Arrow() {
  return (
    <span className="circle orange">
      <ArrowUpRight />
    </span>
  );
}
export function Section({
  id,
  label,
  children,
  title,
  gray = false,
}: {
  id: string;
  label: string;
  children: ReactNode;
  title: ReactNode;
  gray?: boolean;
}) {
  return (
    <section id={id} className={gray ? "gray" : ""}>
      <motion.div
        className="wrap"
        initial={{ y: 16 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
      >
        <div className="label">{label}</div>
        <h2>{title}</h2>
        {children}
      </motion.div>
    </section>
  );
}
export function Portrait({ about = false }) {
  const photo = about ? p.aboutPhoto || p.portrait : p.portrait;
  return (
    <figure className="portrait">
      <img
        src={photo || "avatar.svg"}
        alt={photo ? p.name : "BB placeholder illustration"}
      />
      {!photo && <figcaption>BB · Portrait placeholder</figcaption>}
    </figure>
  );
}
