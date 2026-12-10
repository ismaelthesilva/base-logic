import { Linkedin, Github } from "lucide-react";
import Link from "next/link";

export function DeveloperFooter() {
  return (
    <div className="bl-footer" style={{ paddingBlock: "1rem" }}>
      <div className="bl-wrap bl-footer-row">
        <span className="bl-credit">
          Developed by{" "}
          <Link
            href="https://ismaelsilva.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bl-link"
            style={{ color: "var(--bl-ink)", fontWeight: 550 }}
          >
            Ismael Silva
          </Link>{" "}
          · Full Stack Product Engineer
        </span>
        <div className="bl-social">
          <Link
            href="https://linkedin.com/in/ismaelthesilva"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} aria-hidden="true" />
          </Link>
          <Link
            href="https://github.com/ismaelthesilva"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
