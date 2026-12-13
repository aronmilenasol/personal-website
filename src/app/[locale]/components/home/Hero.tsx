"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { Link } from "@/i18n/routing";
import homeImage from "../../assets/home-image.jpeg";

const Hero = () => {
  const t = useTranslations("Homepage");

  return (
    <section
      className="px-6 py-14 sm:py-20 lg:py-24"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="fade-in-up fade-in-up-1">
          <p
            className="mb-5 text-sm font-medium"
            style={{ color: "var(--color-muted)" }}
          >
            {t("welcome")}
          </p>
          <h1
            className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ color: "var(--color-text)" }}
          >
            {t("name")}
          </h1>
          <p
            className="mt-5 text-lg font-medium sm:text-xl"
            style={{ color: "var(--color-accent)" }}
          >
            {t("role")}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:aronmilena.it@gmail.com"
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: "var(--color-accent)",
                color: "var(--color-surface)",
                outlineColor: "var(--color-accent)",
              }}
            >
              {t("button")}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link
              href="/resume"
              className="inline-flex min-h-11 items-center rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-text)",
                outlineColor: "var(--color-accent)",
              }}
            >
              {t("view-resume")}
            </Link>
          </div>
        </div>

        <figure className="fade-in-up fade-in-up-2 order-first mx-auto mb-2 lg:order-last lg:mb-0">
          <div className="relative">
            <div
              className="absolute -inset-x-3 bottom-[-0.75rem] top-3 rounded-[2.25rem]"
              style={{ backgroundColor: "var(--color-accent-glow)" }}
              aria-hidden="true"
            />
            <div
              className="absolute -right-4 -top-4 h-14 w-14 rounded-2xl border"
              style={{ borderColor: "var(--color-accent)" }}
              aria-hidden="true"
            />
            <Image
              src={homeImage}
              alt="Milena Sol Aron"
              priority
              sizes="(max-width: 640px) 160px, (max-width: 1024px) 224px, 352px"
              className="relative h-40 w-40 rounded-[2rem] border-4 object-cover object-[50%_30%] shadow-lg sm:h-56 sm:w-56 lg:h-[22rem] lg:w-[22rem]"
              style={{ borderColor: "var(--color-surface)" }}
            />
          </div>
        </figure>
      </div>
      <div
        className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-3 border-t pt-5 text-sm"
        style={{
          borderColor: "var(--color-border)",
          color: "var(--color-muted)",
        }}
      >
        <a
          href="https://www.linkedin.com/in/milenasaron/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-accent)]"
          aria-label="LinkedIn"
        >
          <FaLinkedin size={16} aria-hidden="true" />
          LinkedIn
        </a>
        <a
          href="https://github.com/aronmilenasol"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-accent)]"
          aria-label="GitHub"
        >
          <FaGithub size={16} aria-hidden="true" />
          GitHub
        </a>
        <a
          href="mailto:aronmilena.it@gmail.com"
          className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-accent)]"
          aria-label="Email"
        >
          <FiMail size={16} aria-hidden="true" />
          aronmilena.it@gmail.com
        </a>
      </div>
    </section>
  );
};

export default Hero;
