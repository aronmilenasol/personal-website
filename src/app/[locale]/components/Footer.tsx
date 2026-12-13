import { FaGithub, FaEnvelope, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-12 border-t"
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-7 sm:flex-row">
        <p className="text-xs" style={{ color: "var(--color-faint)" }}>
          <span className="font-semibold" style={{ color: "var(--color-text)" }}>
            Milena Sol Aron
          </span>
          <span> · {year}</span>
        </p>
        <div className="flex items-center gap-5">
          <a
            href="https://www.linkedin.com/in/milenasaron/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-[var(--color-accent)]"
            style={{ color: "var(--color-muted)" }}
          >
            <FaLinkedin size={16} />
          </a>
          <a
            href="https://github.com/aronmilenasol"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-[var(--color-accent)]"
            style={{ color: "var(--color-muted)" }}
          >
            <FaGithub size={16} />
          </a>
          <a
            href="mailto:aronmilena.it@gmail.com"
            aria-label="Email"
            className="transition-colors hover:text-[var(--color-accent)]"
            style={{ color: "var(--color-muted)" }}
          >
            <FaEnvelope size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
