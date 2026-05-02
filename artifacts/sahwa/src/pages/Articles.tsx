import { useState } from "react";
import { useListArticles, useGetArticle, getListArticlesQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, ChevronLeft, BookOpen } from "lucide-react";
import { Link, useLocation } from "wouter";

const CATEGORY_LABELS: Record<string, { en: string; ar: string; color: string }> = {
  awareness:      { en: "Awareness",     ar: "توعية",       color: "bg-primary/10 text-primary" },
  tips:           { en: "Tips",          ar: "نصائح",       color: "bg-green-500/10 text-green-600" },
  science:        { en: "Science",       ar: "علم",         color: "bg-blue-500/10 text-blue-600" },
  success_stories:{ en: "Success",       ar: "قصص نجاح",    color: "bg-secondary/10 text-secondary" },
};

function ArticleDetail({ id }: { id: number }) {
  const [, setLocation] = useLocation();
  const { data: article, isLoading } = useGetArticle(id, {
    query: { enabled: !!id, queryKey: useGetArticle.queryKey?.(id) as any },
  });

  if (isLoading) return (
    <div className="max-w-2xl mx-auto px-6 py-12 space-y-6">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-96 w-full rounded-xl" />
    </div>
  );

  if (!article) return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center text-muted-foreground">
      <p>Article not found.</p>
    </div>
  );

  const cat = CATEGORY_LABELS[article.category];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-6 py-12 space-y-8">
        <button
          onClick={() => setLocation("/articles")}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors font-semibold"
          data-testid="button-back-articles"
        >
          <ChevronLeft className="w-4 h-4" />
          All Articles
        </button>
        <div className="space-y-4">
          {cat && (
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${cat.color}`}>
              {cat.en} · {cat.ar}
            </span>
          )}
          <h1 className="text-3xl font-black tracking-tight leading-tight">{article.title}</h1>
          <p className="font-arabic text-xl text-muted-foreground font-bold leading-relaxed" dir="rtl">{article.titleAr}</p>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span className="font-semibold">{article.readingMinutes} min read</span>
            </div>
            <span>{new Date(article.publishedAt).toLocaleDateString("en-EG", { year: "numeric", month: "long", day: "numeric" })}</span>
          </div>
        </div>
        <div className="h-px bg-border" />
        <div className="prose prose-lg max-w-none text-foreground leading-relaxed">
          {article.content.split("\n\n").map((para, i) => (
            <p key={i} className="mb-4">{para}</p>
          ))}
        </div>
        <div className="h-px bg-border" />
        <div className="space-y-2 p-6 rounded-xl bg-card border border-border/60" dir="rtl">
          <h2 className="font-arabic text-xl font-bold text-right">{article.titleAr}</h2>
          <p className="font-arabic text-muted-foreground text-right leading-relaxed">{article.contentAr}</p>
        </div>
      </div>
    </div>
  );
}

export default function Articles() {
  const [filter, setFilter] = useState<string | undefined>(undefined);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const { data: articles, isLoading } = useListArticles(
    filter ? { category: filter } : undefined,
    { query: { queryKey: getListArticlesQueryKey(filter ? { category: filter } : undefined) } }
  );

  if (selectedId !== null) {
    return <ArticleDetail id={selectedId} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
        <header>
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors mb-2 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-black tracking-tight">
            Articles <span className="text-primary font-arabic font-bold ml-2">المقالات</span>
          </h1>
          <p className="text-muted-foreground mt-1">Understanding is the first step to change.</p>
        </header>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setFilter(undefined)}
            data-testid="filter-all"
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
              !filter ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            All · الكل
          </button>
          {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              data-testid={`filter-${k}`}
              className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
                filter === k ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {v.en} · {v.ar}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-36 w-full rounded-xl" />)}
          </div>
        ) : (articles ?? []).length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="font-semibold">No articles found.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {(articles ?? []).map((article) => {
              const cat = CATEGORY_LABELS[article.category];
              return (
                <button
                  key={article.id}
                  onClick={() => setSelectedId(article.id)}
                  data-testid={`card-article-${article.id}`}
                  className="w-full text-left p-6 rounded-xl border border-border/60 bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        {cat && <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${cat.color}`}>{cat.en}</span>}
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
                          <Clock className="w-3.5 h-3.5" />
                          {article.readingMinutes} min
                        </div>
                      </div>
                      <h2 className="font-bold text-lg leading-snug group-hover:text-primary transition-colors">{article.title}</h2>
                      <p className="font-arabic text-sm text-muted-foreground font-semibold" dir="rtl">{article.titleAr}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{article.excerpt}</p>
                    </div>
                    <ChevronLeft className="w-5 h-5 text-muted-foreground rotate-180 shrink-0 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
