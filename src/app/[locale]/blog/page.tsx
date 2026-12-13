import Link from "next/link";
import { getAllPostsMeta } from "../../../../lib/blog";
import { getTranslations } from "next-intl/server";
import { Calendar } from "lucide-react";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function Blog({ params }: Props) {
  const { locale } = await params;
  const posts = await getAllPostsMeta(locale);
  const t = await getTranslations("Blog");

  return (
    <section
      className="px-6 py-14 sm:py-20"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 fade-in-up fade-in-up-1">
          <h1 className="section-title text-3xl font-semibold tracking-tight sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-sm" style={{ color: "var(--color-muted)" }}>
            {t("description")}
          </p>
        </div>

        <div className="space-y-5">
          {posts.length === 0 && (
            <div className="surface-card rounded-2xl p-8 text-center">
              <p className="text-sm">{t("empty")}</p>
            </div>
          )}
          {posts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/${locale}/blog/${post.slug}`}
              className="group block"
            >
              <div
                className={`surface-card project-card fade-in-up fade-in-up-${Math.min(index + 2, 4)} rounded-2xl p-6 sm:p-8`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-base font-semibold leading-snug transition-colors group-hover:text-[var(--color-accent)]">
                    {post.title}
                  </h2>
                  <span className="text-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity text-lg flex-shrink-0">
                    →
                  </span>
                </div>
                <div className="mb-3 mt-2 flex items-center gap-1.5 text-xs" style={{ color: "var(--color-faint)" }}>
                  <Calendar size={11} />
                  {post.date}
                </div>
                {post.description && (
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>{post.description}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
