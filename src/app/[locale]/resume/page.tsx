import { useTranslations } from "next-intl";

const resumes = {
  development: {
    english:
      "https://1drv.ms/b/c/F08004842F117FA8/IQDJ6YlwhBLSSa93L3FGFHdCAe4qPuJSMTegkBLbrTClvYA?e=HNIb7u",
    spanish:
      "https://1drv.ms/b/c/F08004842F117FA8/IQBpHJheF1OORriPyi8OmGYwAYIU6cp2-W2zvjRaABkfNhw?e=8mrZE6",
  },
  infrastructure: {
    english:
      "https://1drv.ms/b/c/F08004842F117FA8/IQA2HbBjI71cT4YAJZLsclrCAUMjanFT8Hi7n8hVHYPOGt8?e=2joxNx",
    spanish:
      "https://1drv.ms/b/c/F08004842F117FA8/IQC1Mq4ePDwBRbUX0KonMDYDAdcSGNl5l2OZQti57-XbYXU?e=cqGqy4",
  },
};

type ResumeCategory = keyof typeof resumes;
type ResumeLanguage = "english" | "spanish";

function ResumeLink({
  category,
  language,
  href,
}: {
  category: ResumeCategory;
  language: ResumeLanguage;
  href: string;
}) {
  const t = useTranslations("Resume");
  const label = t("view-pdf");
  const languageLabel = t(`${language}-label`);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} — ${t(`${category}-title`)} (${languageLabel})`}
      className="rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
      style={{
        color: "var(--color-text)",
        borderColor: "var(--color-border)",
      }}
    >
      {label}
    </a>
  );
}

export default function Resume() {
  const t = useTranslations("Resume");

  const categories = [
    { name: "development", animation: "fade-in-up-2" },
    { name: "infrastructure", animation: "fade-in-up-3" },
  ] as const;

  return (
    <section
      className="px-6 py-14 sm:py-20"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 fade-in-up fade-in-up-1">
          <h1 className="section-title text-3xl sm:text-4xl">
            {t("resume-title")}
          </h1>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {categories.map(({ name: category, animation }) => (
            <article
              key={category}
              className={`surface-card fade-in-up ${animation} rounded-2xl p-6 sm:p-8`}
            >
              <h2 className="mb-3 text-xl font-semibold tracking-tight">
                {t(`${category}-title`)}
              </h2>
              <p
                className="mb-8 text-sm leading-relaxed"
                style={{ color: "var(--color-muted)" }}
              >
                {t(`${category}-description`)}
              </p>

              <div className="space-y-5">
                {(["english", "spanish"] as const).map((language) => {
                  const href = resumes[category][language];

                  return (
                    <div
                      key={language}
                      className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                      style={{ borderColor: "var(--color-border)" }}
                    >
                      <span className="text-sm font-medium">
                        {t(`${language}-label`)}
                      </span>
                      <ResumeLink
                        category={category}
                        language={language}
                        href={href}
                      />
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
