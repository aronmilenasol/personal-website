import { useTranslations } from "next-intl";
import ProjectCard from "../components/project/ProjectCard";

export default function Projects() {
  const t = useTranslations("Projects");

  const projects = [
    {
      title: t("project1-title"),
      description: t("project1-description"),
      technologies: t("project1-technologies").split(","),
      repositoryLink: "https://github.com/aronmilenasol/homelab",
    },
    {
      title: t("project2-title"),
      description: t("project2-description"),
      technologies: t("project2-technologies").split(","),
      repositoryLink: "https://github.com/Aguara-Linux/aguara-linux",
    },
    {
      title: t("project3-title"),
      description: t("project3-description"),
      technologies: t("project3-technologies").split(","),
      repositoryLink: "https://github.com/aronmilenasol/entre-sierras",
      projectLink: "https://entre-sierras.vercel.app",
    },
  ];

  return (
    <section
      className="px-6 py-14 sm:py-20"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 fade-in-up fade-in-up-1">
          <h1 className="section-title text-3xl sm:text-4xl">
            {t("projects-title")}
          </h1>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              index={index}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              repositoryLink={project.repositoryLink}
              projectLink={project.projectLink}
              repositoryText={t("repository")}
              projectText={t("link")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
