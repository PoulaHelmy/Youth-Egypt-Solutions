import { useState } from "react";
import { useListArticles, useGetArticle, getListArticlesQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, ChevronLeft, BookOpen, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import AppLayout from "@/components/AppLayout";

const CATS: Record<string, { en: string; ar: string; color: string; bg: string; dot: string }> = {
  awareness:       { en: "Awareness",  ar: "توعية",     color: "text-violet-400",  bg: "bg-violet-500/15 border-violet-500/20",  dot: "bg-violet-400" },
  tips:            { en: "Tips",       ar: "نصائح",     color: "text-green-400",   bg: "bg-green-500/15 border-green-500/20",    dot: "bg-green-400" },
  science:         { en: "Science",    ar: "علم",        color: "text-blue-400",    bg: "bg-blue-500/15 border-blue-500/20",      dot: "bg-blue-400" },
  success_stories: { en: "Success",    ar: "قصص نجاح",  color: "text-amber-400",   bg: "bg-amber-500/15 border-amber-500/20",    dot: "bg-amber-400" },
};

const CAT_GLOWS: Record<string, string> = {
  awareness: "rgba(139,92,246,0.1)", tips: "rgba(34,197,94,0.1)",
  science: "rgba(59,130,246,0.1)", success_stories: "rgba(251,191,36,0.1)",
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.45, ease: [0.22,1,0.36,1] } }),
};

function ArticleDetail({ id, onBack }: { id: number; onBack: () => void }) {
  const { data: article, isLoading } = useGetArticle(id, {
    query: { enabled: !!id, queryKey: useGetArticle.queryKey?.(id) as any },
  });

  if (isLoading) return (
    <div className="max-w-2xl mx-auto px-6 py-12 space-y-5">
      <Skeleton className="h-6 w-32 rounded-full bg-white/4" />
      <Skeleton className="h-10 w-3/4 rounded-xl bg-white/4" />
      <Skeleton className="h-4 w-48 rounded bg-white/3" />
      <Skeleton className="h-64 rounded-2xl bg-white/3" />
    </div>
  );

  if (!article) return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center text-muted-foreground">
      <p>Article not found.</p>
    </div>
  );

  const cat = CATS[article.category];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }}
      className="max-w-2xl mx-auto px-6 py-10 space-y-7"
    >
      <motion.button
        whileHover={{ x: -3 }} whileTap={{ scale: 0.97 }}
        onClick={onBack}
        data-testid="button-back-articles"
        className="flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-primary transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> All Articles
      </motion.button>

      {/* Article header */}
      <div className="glass rounded-2xl border border-white/5 p-6 space-y-4"
        style={{ boxShadow: `0 0 60px ${CAT_GLOWS[article.category] ?? "transparent"}` }}
      >
        <div className="flex items-center gap-2 flex-wrap">
          {cat && (
            <span className={`text-[10px] font-black px-3 py-1 rounded-full border ${cat.bg} ${cat.color}`}>
              {cat.en} · {cat.ar}
            </span>
          )}
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground font-bold">
            <Clock className="w-3.5 h-3.5" /> {article.readingMinutes} min read
          </span>
          <span className="text-xs text-muted-foreground">
            {new Date(article.publishedAt).toLocaleDateString("en-EG", { year: "numeric", month: "short", day: "numeric" })}
          </span>
        </div>
        <h1 className="text-2xl font-black leading-snug">{article.title}</h1>
        <p className="font-arabic text-base text-primary/80 font-bold leading-relaxed" dir="rtl">{article.titleAr}</p>
      </div>

      {/* English content */}
      <div className="space-y-4 text-sm text-muted-foreground leading-7">
        {article.content.split("\n\n").map((para, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
            className="text-foreground/80"
          >
            {para}
          </motion.p>
        ))}
      </div>

      {/* Arabic version */}
      <div className="glass rounded-2xl border border-primary/10 p-6 space-y-3" dir="rtl">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="text-[10px] font-black text-primary uppercase tracking-widest">النسخة العربية</span>
        </div>
        <h2 className="font-arabic font-black text-lg">{article.titleAr}</h2>
        <p className="font-arabic text-sm text-muted-foreground leading-7">{article.contentAr}</p>
      </div>
    </motion.div>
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
    return (
      <AppLayout>
        <ArticleDetail id={selectedId} onBack={() => setSelectedId(null)} />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto px-6 py-8 space-y-6">

        <motion.header initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-black tracking-tight">
            Articles <span className="font-arabic text-primary">المقالات</span>
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Understanding is the first step to change.</p>
        </motion.header>

        {/* Filter pills */}
        <div className="flex gap-2 flex-wrap">
          {[undefined, ...Object.keys(CATS)].map((cat) => (
            <motion.button
              key={cat ?? "all"} whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              data-testid={cat ? `filter-${cat}` : "filter-all"}
              className={`relative px-4 py-1.5 rounded-full text-xs font-black transition-all ${
                filter === cat ? "text-primary-foreground" : "glass border border-white/5 text-muted-foreground hover:text-foreground"
              }`}
            >
              {filter === cat && (
                <motion.div layoutId="article-filter" className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/30"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.35 }} />
              )}
              <span className="relative">
                {cat ? `${CATS[cat].en} · ${CATS[cat].ar}` : "All · الكل"}
              </span>
            </motion.button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1,2,3].map(i => <Skeleton key={i} className="h-36 rounded-2xl bg-white/3" />)}
          </div>
        ) : (articles ?? []).length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl glass border border-white/5 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-bold text-muted-foreground">No articles found.</p>
          </motion.div>
        ) : (
          <motion.div
            initial="hidden" animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
            className="space-y-3"
          >
            {(articles ?? []).map((article, i) => {
              const cat = CATS[article.category];
              return (
                <motion.button
                  key={article.id}
                  variants={fadeUp} custom={i}
                  whileHover={{ x: 3, transition: { duration: 0.2 } }}
                  onClick={() => setSelectedId(article.id)}
                  data-testid={`card-article-${article.id}`}
                  className="w-full text-left glass rounded-2xl border border-white/5 hover:border-white/10 p-5 transition-all group"
                  style={{ boxShadow: `0 0 30px ${CAT_GLOWS[article.category] ?? "transparent"}` }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        {cat && (
                          <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${cat.bg} ${cat.color}`}>
                            {cat.en}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-bold">
                          <Clock className="w-3 h-3" /> {article.readingMinutes} min
                        </span>
                      </div>
                      <h2 className="font-black text-sm leading-snug group-hover:text-primary transition-colors">
                        {article.title}
                      </h2>
                      <p className="font-arabic text-xs text-muted-foreground font-bold" dir="rtl">{article.titleAr}</p>
                      <p className="text-xs text-muted-foreground/70 leading-relaxed line-clamp-2">{article.excerpt}</p>
                    </div>
                    <motion.div
                      className="w-8 h-8 rounded-xl glass border border-white/8 flex items-center justify-center shrink-0 group-hover:border-primary/30 group-hover:bg-primary/10 transition-all"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </motion.div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}
