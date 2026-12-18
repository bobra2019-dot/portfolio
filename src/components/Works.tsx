import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
  X,
  Check,
  Layers,
  TrendingUp,
} from "lucide-react";
import { CATEGORIES, PROJECTS, type Category, type Project } from "../data/projects";
import ProjectPreview from "./ProjectPreview";

function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
}: {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[80] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-panel sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink/80 text-white backdrop-blur transition-colors hover:bg-lime-accent hover:text-ink"
          aria-label="Закрыть"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-y-auto">
          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden">
            <ProjectPreview id={project.id} label={`${project.title} — пример сайта`} />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2 sm:left-6">
              <span className="rounded-full bg-lime-accent px-3 py-1 text-xs font-bold text-ink">
                {project.categoryLabel}
              </span>
              <span className="rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                {project.year}
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{project.title}</h3>
                <p className="mt-1.5 text-zinc-400">{project.client}</p>
              </div>
              <div className="flex items-center gap-4 text-sm text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-lime-accent" /> {project.year}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-lime-accent" /> {project.duration}
                </span>
              </div>
            </div>

            <p className="mt-5 leading-relaxed text-zinc-300">{project.description}</p>

            {/* Results */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {project.results.map((r) => (
                <div key={r.label} className="rounded-xl border border-lime-accent/25 bg-lime-accent/5 p-4">
                  <div className="flex items-center gap-1.5 text-lime-accent">
                    <TrendingUp className="h-4 w-4" />
                    <span className="font-display text-xl font-bold">{r.value}</span>
                  </div>
                  <div className="mt-1 text-sm text-zinc-400">{r.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold tracking-widest text-white uppercase">
                  <Layers className="h-4 w-4 text-lime-accent" /> Что реализовано
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-widest text-white uppercase">Технологии</h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-white/10 bg-panel-2 px-3 py-1.5 text-sm font-semibold text-zinc-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <a
                  href="https://t.me/CRMUX"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-lime-accent px-5 py-3.5 font-bold text-ink transition-transform hover:scale-[1.02]"
                >
                  Хочу похожий проект
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Prev / Next */}
        <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 sm:px-6">
          <button
            onClick={onPrev}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" /> Предыдущий
          </button>
          <button
            onClick={onNext}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            Следующий <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Works() {
  const [category, setCategory] = useState<Category>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);

  const counts = useMemo(() => {
    const map = new Map<Category, number>();
    map.set("all", PROJECTS.length);
    PROJECTS.forEach((p) => map.set(p.category, (map.get(p.category) ?? 0) + 1));
    return map;
  }, []);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const byCat = category === "all" || p.category === category;
      const q = query.trim().toLowerCase();
      const byQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.short.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return byCat && byQuery;
    });
  }, [category, query]);

  const step = (dir: 1 | -1) => {
    if (!selected) return;
    const idx = filtered.findIndex((p) => p.id === selected.id);
    const next = filtered[(idx + dir + filtered.length) % filtered.length];
    setSelected(next);
  };

  return (
    <section id="works" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-sm font-bold tracking-[0.2em] text-lime-accent uppercase">Портфолио</div>
            <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
              Мои работы
            </h2>
            <p className="mt-3 max-w-xl text-zinc-400">
              Сайты, магазины и CRM-системы для разных отраслей. Нажмите на проект, чтобы
              посмотреть детали, технологии и результаты.
            </p>
          </div>
          <div className="relative">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по проектам…"
              className="w-64 rounded-xl border border-white/10 bg-panel py-3 pr-4 pl-10 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-lime-accent/60"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="reveal mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-all ${
                category === cat.id
                  ? "bg-lime-accent text-ink"
                  : "border border-white/10 bg-panel text-zinc-400 hover:border-white/25 hover:text-white"
              }`}
            >
              {cat.label}
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                  category === cat.id ? "bg-ink/15 text-ink" : "bg-white/10 text-zinc-400"
                }`}
              >
                {counts.get(cat.id) ?? 0}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, i) => (
              <article
                key={project.id}
                onClick={() => setSelected(project)}
                className="reveal group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-panel transition-all hover:-translate-y-1.5 hover:border-lime-accent/40 hover:shadow-2xl hover:shadow-lime-accent/5"
                style={{ transitionDelay: `${(i % 3) * 60}ms` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]">
                    <ProjectPreview id={project.id} label={`${project.title} — пример сайта`} />
                  </div>
                  <span className="absolute right-3 bottom-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-lime-accent text-ink opacity-0 shadow-lg transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-lime-accent">{project.categoryLabel}</span>
                    <span className="text-zinc-500">{project.year}</span>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-semibold text-white transition-colors group-hover:text-lime-accent">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">{project.short}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((s) => (
                      <span key={s} className="rounded-md bg-white/5 px-2 py-1 text-xs font-semibold text-zinc-400">
                        {s}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="rounded-md bg-white/5 px-2 py-1 text-xs font-semibold text-zinc-500">
                        +{project.stack.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-white/15 bg-panel/50 px-6 py-16 text-center">
            <Search className="mx-auto h-10 w-10 text-zinc-600" />
            <p className="mt-4 text-lg font-semibold text-white">Ничего не нашлось</p>
            <p className="mt-1 text-sm text-zinc-500">
              Попробуйте изменить запрос или выбрать другую категорию.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              className="mt-5 rounded-lg bg-lime-accent px-5 py-2.5 text-sm font-bold text-ink"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>

      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => setSelected(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </section>
  );
}
