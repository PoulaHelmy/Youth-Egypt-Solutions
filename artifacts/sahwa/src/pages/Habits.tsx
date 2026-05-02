import { useState } from "react";
import {
  useListHabits, useCreateHabit, useDeleteHabit, useCompleteHabit, getListHabitsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Plus, Trash2, CheckCircle2, Circle, Target, X } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const CATS: Record<string, { en: string; ar: string; color: string; dot: string }> = {
  focus:       { en: "Focus",       ar: "تركيز",        color: "bg-violet-500/15 text-violet-400 border-violet-500/20",  dot: "bg-violet-400" },
  health:      { en: "Health",      ar: "صحة",          color: "bg-green-500/15 text-green-400 border-green-500/20",     dot: "bg-green-400" },
  social:      { en: "Social",      ar: "اجتماعي",      color: "bg-blue-500/15 text-blue-400 border-blue-500/20",        dot: "bg-blue-400" },
  learning:    { en: "Learning",    ar: "تعلم",          color: "bg-purple-500/15 text-purple-400 border-purple-500/20",  dot: "bg-purple-400" },
  mindfulness: { en: "Mindfulness", ar: "وعي",           color: "bg-teal-500/15 text-teal-400 border-teal-500/20",        dot: "bg-teal-400" },
  offline:     { en: "Offline",     ar: "بدون إنترنت",  color: "bg-orange-500/15 text-orange-400 border-orange-500/20",  dot: "bg-orange-400" },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.45, ease: [0.22,1,0.36,1] } }),
};

export default function Habits() {
  const qc = useQueryClient();
  const { data: habits, isLoading } = useListHabits();
  const createHabit  = useCreateHabit();
  const deleteHabit  = useDeleteHabit();
  const completeHabit = useCompleteHabit();

  const [filter, setFilter]     = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [name, setName]         = useState("");
  const [nameAr, setNameAr]     = useState("");
  const [category, setCategory] = useState("focus");
  const [frequency, setFrequency] = useState("daily");

  const filtered = (habits ?? []).filter((h) => filter === "all" || h.category === filter);
  const todayDone = (habits ?? []).filter((h) => h.completedToday).length;
  const totalHabits = (habits ?? []).length;

  const handleCreate = () => {
    if (!name.trim() || !nameAr.trim()) return;
    createHabit.mutate(
      { data: { name, nameAr, category: category as any, frequency: frequency as any } },
      { onSuccess: () => { qc.invalidateQueries({ queryKey: getListHabitsQueryKey() }); setName(""); setNameAr(""); setShowForm(false); } }
    );
  };

  const handleComplete = (id: number) =>
    completeHabit.mutate({ id } as any, { onSuccess: () => qc.invalidateQueries({ queryKey: getListHabitsQueryKey() }) });

  const handleDelete = (id: number) =>
    deleteHabit.mutate({ id } as any, { onSuccess: () => qc.invalidateQueries({ queryKey: getListHabitsQueryKey() }) });

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto px-6 py-8 space-y-6">

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-black tracking-tight">
              Habits <span className="font-arabic text-primary">عاداتي</span>
            </h1>
            <p className="text-muted-foreground text-sm mt-1">Build the routines that rewire your mind.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={() => setShowForm(!showForm)}
            data-testid="button-add-habit"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-primary-foreground font-black text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow"
          >
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {showForm ? "Cancel" : "New Habit"}
          </motion.button>
        </motion.header>

        {/* Progress bar */}
        {totalHabits > 0 && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="glass rounded-2xl border border-white/5 p-4 flex items-center gap-4"
          >
            <div className="flex-1">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-muted-foreground">Today's Progress</span>
                <span className="text-primary">{todayDone} / {totalHabits}</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-violet-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${totalHabits ? (todayDone / totalHabits) * 100 : 0}%` }}
                  transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
                />
              </div>
            </div>
            <div className="text-2xl font-black text-primary tabular-nums">
              {totalHabits ? Math.round((todayDone / totalHabits) * 100) : 0}%
            </div>
          </motion.div>
        )}

        {/* Add form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }}
              className="glass rounded-2xl border border-primary/20 p-5 space-y-4 shadow-xl shadow-primary/5"
            >
              <h3 className="font-black text-base flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-primary/15 flex items-center justify-center">
                  <Plus className="w-3.5 h-3.5 text-primary" />
                </div>
                Add a New Habit
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Name (English)</label>
                  <Input placeholder="e.g. No Social Media" value={name} onChange={(e) => setName(e.target.value)}
                    data-testid="input-habit-name"
                    className="bg-white/4 border-white/8 focus:border-primary/40 rounded-xl h-10" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">الاسم بالعربي</label>
                  <Input placeholder="مثال: لا سوشيال ميديا" value={nameAr} onChange={(e) => setNameAr(e.target.value)}
                    dir="rtl" className="font-arabic bg-white/4 border-white/8 focus:border-primary/40 rounded-xl h-10"
                    data-testid="input-habit-name-ar" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Category</label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger data-testid="select-habit-category" className="bg-white/4 border-white/8 rounded-xl h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(CATS).map(([k, v]) => (
                        <SelectItem key={k} value={k}>{v.en} · <span className="font-arabic">{v.ar}</span></SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Frequency</label>
                  <Select value={frequency} onValueChange={setFrequency}>
                    <SelectTrigger data-testid="select-habit-frequency" className="bg-white/4 border-white/8 rounded-xl h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily · يومي</SelectItem>
                      <SelectItem value="weekly">Weekly · أسبوعي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex gap-3 pt-1">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={handleCreate}
                  disabled={createHabit.isPending}
                  data-testid="button-submit-habit"
                  className="h-10 px-6 rounded-full bg-primary text-primary-foreground font-black text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow disabled:opacity-50"
                >
                  {createHabit.isPending ? "Adding…" : "Add Habit"}
                </motion.button>
                <button onClick={() => setShowForm(false)}
                  className="h-10 px-5 rounded-full glass border border-white/8 font-bold text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filter pills */}
        <div className="flex gap-2 flex-wrap">
          {["all", ...Object.keys(CATS)].map((cat) => (
            <motion.button
              key={cat} whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              data-testid={`filter-${cat}`}
              className={`relative px-4 py-1.5 rounded-full text-xs font-black transition-all ${
                filter === cat
                  ? "text-primary-foreground"
                  : "glass border border-white/5 text-muted-foreground hover:text-foreground"
              }`}
            >
              {filter === cat && (
                <motion.div layoutId="habit-filter" className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/30"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.35 }} />
              )}
              <span className="relative">
                {cat === "all" ? "All · الكل" : `${CATS[cat].en} · ${CATS[cat].ar}`}
              </span>
            </motion.button>
          ))}
        </div>

        {/* List */}
        {isLoading ? (
          <div className="space-y-3">
            {[1,2,3,4].map(i => <Skeleton key={i} className="h-20 rounded-2xl bg-white/3" />)}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 rounded-2xl glass border border-white/5 flex items-center justify-center mx-auto mb-4">
              <Target className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-bold text-muted-foreground">No habits yet.</p>
            <p className="text-sm text-muted-foreground/50 mt-1">Add your first habit to start your awakening.</p>
          </motion.div>
        ) : (
          <motion.div
            initial="hidden" animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            className="space-y-2.5"
          >
            <AnimatePresence>
              {filtered.map((habit, i) => {
                const cat = CATS[habit.category] ?? { en: habit.category, ar: "", color: "bg-white/5 text-muted-foreground border-white/5", dot: "bg-white/30" };
                return (
                  <motion.div
                    key={habit.id}
                    variants={fadeUp} custom={i}
                    exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                    whileHover={{ x: 2 }}
                    data-testid={`card-habit-${habit.id}`}
                    className={`flex items-center gap-4 p-4 rounded-2xl glass border transition-all group ${
                      habit.completedToday ? "border-primary/25 bg-primary/5" : "border-white/5 hover:border-white/10"
                    }`}
                  >
                    {/* Check button */}
                    <motion.button
                      onClick={() => !habit.completedToday && handleComplete(habit.id)}
                      disabled={habit.completedToday || completeHabit.isPending}
                      data-testid={`button-complete-${habit.id}`}
                      whileTap={{ scale: 0.85 }}
                      className="shrink-0 disabled:cursor-default"
                    >
                      {habit.completedToday ? (
                        <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }}>
                          <CheckCircle2 className="w-8 h-8 text-primary drop-shadow-[0_0_8px_rgba(139,92,246,0.6)]" />
                        </motion.div>
                      ) : (
                        <Circle className="w-8 h-8 text-white/20 group-hover:text-primary/60 transition-colors" />
                      )}
                    </motion.button>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`font-black text-sm ${habit.completedToday ? "line-through opacity-50" : ""}`}>{habit.name}</span>
                        <span className="font-arabic text-xs text-muted-foreground" dir="rtl">{habit.nameAr}</span>
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${cat.color}`}>{cat.en}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-xs font-bold text-orange-400">
                          <Flame className="w-3 h-3" /> {habit.streak}d
                        </span>
                        <span className="text-[10px] text-muted-foreground/50 capitalize">{habit.frequency}</span>
                      </div>
                    </div>

                    {/* Delete */}
                    <motion.button
                      onClick={() => handleDelete(habit.id)}
                      data-testid={`button-delete-${habit.id}`}
                      whileTap={{ scale: 0.9 }}
                      className="opacity-0 group-hover:opacity-100 p-2 rounded-xl text-muted-foreground hover:text-red-400 hover:bg-red-400/10 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </motion.button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}
