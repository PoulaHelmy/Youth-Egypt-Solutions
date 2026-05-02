import { useState } from "react";
import {
  useListHabits,
  useCreateHabit,
  useDeleteHabit,
  useCompleteHabit,
  getListHabitsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Plus, Trash2, CheckCircle2, Circle } from "lucide-react";
import { Link } from "wouter";

const CATEGORY_LABELS: Record<string, { en: string; ar: string; color: string }> = {
  focus:       { en: "Focus",       ar: "تركيز",     color: "bg-primary/10 text-primary" },
  health:      { en: "Health",      ar: "صحة",       color: "bg-green-500/10 text-green-600" },
  social:      { en: "Social",      ar: "اجتماعي",   color: "bg-blue-500/10 text-blue-600" },
  learning:    { en: "Learning",    ar: "تعلم",      color: "bg-purple-500/10 text-purple-600" },
  mindfulness: { en: "Mindfulness", ar: "وعي",       color: "bg-teal-500/10 text-teal-600" },
  offline:     { en: "Offline",     ar: "بدون إنترنت", color: "bg-secondary/10 text-secondary" },
};

export default function Habits() {
  const queryClient = useQueryClient();
  const { data: habits, isLoading } = useListHabits();
  const createHabit = useCreateHabit();
  const deleteHabit = useDeleteHabit();
  const completeHabit = useCompleteHabit();

  const [filter, setFilter] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [nameAr, setNameAr] = useState("");
  const [category, setCategory] = useState<string>("focus");
  const [frequency, setFrequency] = useState<string>("daily");

  const filtered = (habits ?? []).filter((h) => filter === "all" || h.category === filter);

  const handleCreate = () => {
    if (!name.trim() || !nameAr.trim()) return;
    createHabit.mutate(
      { data: { name, nameAr, category: category as any, frequency: frequency as any } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListHabitsQueryKey() });
          setName(""); setNameAr(""); setShowForm(false);
        },
      }
    );
  };

  const handleComplete = (id: number) => {
    completeHabit.mutate({ id } as any, {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getListHabitsQueryKey() }),
    });
  };

  const handleDelete = (id: number) => {
    deleteHabit.mutate({ id } as any, {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getListHabitsQueryKey() }),
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors mb-2 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-4xl font-black tracking-tight">
              Habits <span className="text-primary font-arabic font-bold ml-2">عاداتي</span>
            </h1>
            <p className="text-muted-foreground mt-1">Build the routines that rewire your mind.</p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="rounded-full px-6 font-bold shadow-md shadow-primary/20"
            data-testid="button-add-habit"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Habit
          </Button>
        </header>

        {showForm && (
          <Card className="border-primary/30 shadow-lg shadow-primary/5 bg-card">
            <CardHeader>
              <CardTitle className="font-bold">Add a New Habit</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Name (English)</label>
                  <Input
                    placeholder="e.g. No Social Media"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    data-testid="input-habit-name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Name (Arabic)</label>
                  <Input
                    placeholder="مثال: لا سوشيال ميديا"
                    value={nameAr}
                    onChange={(e) => setNameAr(e.target.value)}
                    dir="rtl"
                    className="font-arabic"
                    data-testid="input-habit-name-ar"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Category</label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger data-testid="select-habit-category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                        <SelectItem key={k} value={k}>{v.en} · {v.ar}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Frequency</label>
                  <Select value={frequency} onValueChange={setFrequency}>
                    <SelectTrigger data-testid="select-habit-frequency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily · يومي</SelectItem>
                      <SelectItem value="weekly">Weekly · أسبوعي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Button onClick={handleCreate} disabled={createHabit.isPending} className="rounded-full font-bold" data-testid="button-submit-habit">
                  {createHabit.isPending ? "Adding..." : "Add Habit"}
                </Button>
                <Button variant="outline" onClick={() => setShowForm(false)} className="rounded-full">Cancel</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex gap-2 flex-wrap">
          {["all", ...Object.keys(CATEGORY_LABELS)].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              data-testid={`filter-${cat}`}
              className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
                filter === cat
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat === "all" ? "All · الكل" : `${CATEGORY_LABELS[cat].en} · ${CATEGORY_LABELS[cat].ar}`}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-20 w-full rounded-xl" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg font-semibold">No habits yet.</p>
            <p className="text-sm mt-1">Add your first habit to start your awakening.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((habit) => {
              const cat = CATEGORY_LABELS[habit.category] ?? { en: habit.category, ar: "", color: "bg-muted text-foreground" };
              return (
                <div
                  key={habit.id}
                  data-testid={`card-habit-${habit.id}`}
                  className="flex items-center gap-4 p-4 rounded-xl border border-border/60 bg-card hover:border-primary/30 transition-all group"
                >
                  <button
                    onClick={() => !habit.completedToday && handleComplete(habit.id)}
                    disabled={habit.completedToday || completeHabit.isPending}
                    data-testid={`button-complete-${habit.id}`}
                    className="shrink-0 transition-transform hover:scale-110 disabled:cursor-default"
                  >
                    {habit.completedToday ? (
                      <CheckCircle2 className="w-7 h-7 text-primary" />
                    ) : (
                      <Circle className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-base">{habit.name}</span>
                      <span className="font-arabic text-sm text-muted-foreground" dir="rtl">{habit.nameAr}</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${cat.color}`}>{cat.en}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1 text-sm text-secondary font-bold">
                        <Flame className="w-3.5 h-3.5" />
                        {habit.streak} day streak
                      </div>
                      <span className="text-xs text-muted-foreground">{habit.frequency}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(habit.id)}
                    data-testid={`button-delete-${habit.id}`}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all p-2 rounded-lg hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
