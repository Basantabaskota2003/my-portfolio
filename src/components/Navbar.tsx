import { useState, useEffect, useRef } from "react";
import { Brand, Links } from "./Shared";
import { ArrowUpRight, Menu, X } from "lucide-react";
export default function Navbar() {
  const [open, toggle] = useState(false),
    [active, set] = useState("home");
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function update() {
      set(
        Array.from(
          document.querySelectorAll(
            "main > section:not(#services):not(#achievements)",
          ),
        )
          .filter((s) => s.getBoundingClientRect().top < innerHeight * 0.36)
          .pop()?.id || "home",
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div className="wrap">
        <Brand />
        <a href="#contact" className="btn" onClick={() => toggle(false)}>
          Contact Me <ArrowUpRight size={18} />
        </a>
        <button
          className="menu"
          aria-expanded={open}
          aria-label="Navigation"
          ref={button}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "open" : ""}>
          <Links active={active} close={() => toggle(false)} />
        </nav>
      </div>
    </header>
  );
}
