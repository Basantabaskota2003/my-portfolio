import { Brand, Links, Socials } from "./Shared";
import { profile } from "../data/portfolio";
import { ArrowUp } from "lucide-react";
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="row">
          <Brand full />
          <nav>
            <Links />
          </nav>
          <a className="circle orange" href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
        <div className="row">
          <small>
            © {new Date().getFullYear()} {profile.name}
          </small>
          <small>Designed & built with care in {profile.location}.</small>
          <Socials />
        </div>
      </div>
    </footer>
  );
}
