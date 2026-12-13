import { useTranslations } from "next-intl";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

const AboutMe = () => {
  const t = useTranslations("About");

  return (
    <section
      className="px-6 py-16 sm:py-20"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="mx-auto max-w-5xl space-y-14">
        <div className="fade-in-up fade-in-up-1">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="section-title">{t("about-title")}</h2>
          </div>
          <div className="surface-card rounded-2xl p-6 sm:p-9">
            {t("introduction")
              .split("\n\n")
              .map((paragraph, index) => (
                <p
                  key={index}
                  className={`leading-relaxed ${index === 0 ? "mb-5 text-lg font-medium sm:text-xl" : "mb-4 text-sm sm:text-base"} ${index === 0 ? "" : "last:mb-0"}`}
                  style={{ color: "var(--color-text)" }}
                >
                  {paragraph}
                </p>
              ))}
          </div>
        </div>
        <div className="fade-in-up fade-in-up-3 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          <section className="flex flex-col">
            <h2 className="section-title mb-6">{t("contact")}</h2>
            <div className="surface-card flex-1 rounded-2xl p-6 sm:p-7">
              <p className="text-sm" style={{ color: "var(--color-muted)" }}>
                {t("contact-description")}
              </p>
              <div className="mt-5 space-y-4">
                <a
                  href="https://www.linkedin.com/in/milenasaron/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm transition-colors hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-muted)" }}
                >
                  <FaLinkedin size={16} aria-hidden="true" />
                  linkedin.com/in/milenasaron
                </a>
                <a
                  href="https://github.com/aronmilenasol"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm transition-colors hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-muted)" }}
                >
                  <FaGithub size={16} aria-hidden="true" />
                  github.com/aronmilenasol
                </a>
                <a
                  href="mailto:aronmilena.it@gmail.com"
                  className="flex items-center gap-3 text-sm transition-colors hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-muted)" }}
                >
                  <FiMail size={16} aria-hidden="true" />
                  aronmilena.it@gmail.com
                </a>
              </div>
            </div>
          </section>

          <section className="flex flex-col">
            <h2 className="section-title mb-6">{t("about-website-title")}</h2>
            <div className="surface-card flex flex-1 flex-col rounded-2xl p-6 sm:p-7">
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-muted)" }}
              >
                {t("about-website-technologies")}
              </p>
              <a
                href="https://github.com/aronmilenasol/personal-website"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex items-center gap-2 pt-5 text-sm link-retro"
                style={{ color: "var(--color-muted)" }}
              >
                <FaGithub size={14} />
                {t("about-website-repository")}
              </a>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
