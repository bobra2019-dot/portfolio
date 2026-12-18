import { Code2, ArrowUp, Send, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-white/10 bg-panel/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Понравилась работа?
          </h2>
          <p className="mt-4 text-zinc-400">
            Напишите мне — обсудим ваш проект и предложу решение под вашу задачу.
          </p>
        </div>

        <div className="reveal mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
          <a
            href="https://t.me/CRMUX"
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-panel p-6 transition-all hover:-translate-y-1 hover:border-lime-accent/40"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime-accent/10 text-lime-accent transition-colors group-hover:bg-lime-accent group-hover:text-ink">
              <Send className="h-6 w-6" />
            </span>
            <span className="text-sm text-zinc-500">Telegram</span>
            <span className="font-bold text-white">@CRMUX</span>
          </a>

          <a
            href="tel:+79965640101"
            className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-panel p-6 transition-all hover:-translate-y-1 hover:border-lime-accent/40"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime-accent/10 text-lime-accent transition-colors group-hover:bg-lime-accent group-hover:text-ink">
              <Phone className="h-6 w-6" />
            </span>
            <span className="text-sm text-zinc-500">Телефон</span>
            <span className="font-bold text-white">+7 996 564-01-01</span>
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 bg-ink py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 sm:px-6 md:flex-row lg:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-accent text-ink">
              <Code2 className="h-5 w-5" strokeWidth={2.4} />
            </span>
            <span className="font-display text-sm font-semibold text-white">
              ЕВГЕНИЙ<span className="text-lime-accent">.</span>
            </span>
          </a>

          <p className="text-center text-sm text-zinc-500">
            © {new Date().getFullYear()} Евгений. Сайты и CRM под ключ.
          </p>

          <a
            href="#top"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition-colors hover:border-lime-accent/50 hover:text-lime-accent"
            aria-label="Наверх"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
