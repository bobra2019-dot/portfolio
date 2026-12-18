import { ArrowDown, Send } from "lucide-react";
import ProjectPreview from "./ProjectPreview";
import { TECH_STACK } from "../data/projects";
import { useCountUp } from "../hooks/useReveal";

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, value: v } = useCountUp(value);
  return (
    <div>
      <div className="font-display text-3xl font-bold text-white sm:text-4xl">
        <span ref={ref}>{v}</span>
        <span className="text-lime-accent">{suffix}</span>
      </div>
      <div className="mt-1 text-sm text-zinc-500">{label}</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="line-grid absolute inset-0" aria-hidden />
      <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-lime-accent/10 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-lime-accent/30 bg-lime-accent/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-lime-accent uppercase">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-accent" />
              </span>
              Открыт к новым проектам
            </div>

            <h1 className="font-display mt-6 text-4xl leading-[1.08] font-bold text-white sm:text-5xl xl:text-[3.4rem]">
              Сайты и CRM-системы, которые{" "}
              <span className="text-lime-accent">приносят клиентов</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
              Я — Евгений, веб-разработчик. Создаю сайты, интернет-магазины и
              CRM-системы под ключ: от идеи и дизайна до запуска и поддержки. 5 лет опыта,
              40+ запущенных проектов.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#works"
                className="group flex items-center gap-2 rounded-xl bg-lime-accent px-6 py-3.5 font-bold text-ink transition-transform hover:scale-[1.03]"
              >
                Смотреть работы
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href="https://t.me/CRMUX"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-bold text-white transition-colors hover:border-lime-accent/50 hover:text-lime-accent"
              >
                Написать в Telegram
                <Send className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <Stat value={40} suffix="+" label="запущенных проектов" />
              <Stat value={5} suffix=" лет" label="опыта разработки" />
              <Stat value={98} suffix="%" label="клиентов довольны" />
            </div>
          </div>

          {/* Browser mockup */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-panel shadow-2xl shadow-black/60">
              <div className="aspect-[16/10] w-full">
                <ProjectPreview id="estate-crm" label="Эстейт CRM — интерфейс системы" />
              </div>
            </div>

            <div className="absolute -right-3 -bottom-5 hidden rounded-xl border border-white/10 bg-panel-2 px-4 py-3 shadow-xl sm:block">
              <div className="text-xs text-zinc-500">Последний проект</div>
              <div className="mt-0.5 text-sm font-bold text-white">
                Эстейт CRM <span className="text-lime-accent">· 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tech marquee */}
      <div className="relative border-y border-white/10 bg-panel/60 py-4">
        <div className="flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
            {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
              <span key={i} className="flex items-center gap-10 text-sm font-bold tracking-widest whitespace-nowrap text-zinc-500 uppercase">
                {tech}
                <span className="h-1.5 w-1.5 rounded-full bg-lime-accent" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
