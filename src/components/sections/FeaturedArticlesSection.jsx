import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

export default function FeaturedArticlesSection({ articles }) {
  if (!articles.length) return null;

  return (
    <section className="w-full bg-white py-20 lg:py-24 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <article
              key={idx}
              className="group flex flex-col border border-slate-200 bg-white overflow-hidden hover:border-emerald-600 transition-colors"
            >
              <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
                <Image
                  src={article.image || "/images/article-placeholder.jpg"}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex flex-col flex-1 justify-between p-6 gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    <span>{article.tag}</span>
                    {article.date && (
                      <span className="inline-flex items-center gap-1 text-slate-500 font-normal">
                        <Calendar className="w-3.5 h-3.5" />
                        {article.date}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-blue-950 group-hover:text-emerald-800 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <Link
                  href={article.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-950 group-hover:text-emerald-700 pt-2"
                >
                  <span>{article.readMoreLabel ?? "Read Insight"}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
