import {
  useLayoutEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import { Smartphone, Laptop, Headphones, Tv, Search, ShoppingCart } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Общая рамка «браузера»: все макеты рисуются в размере 800 × 500   */
/* ------------------------------------------------------------------ */

function Chrome({
  url,
  dark = true,
  children,
}: {
  url: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex h-[500px] w-[800px] flex-col overflow-hidden ${dark ? "bg-[#0e1013]" : "bg-white"}`}
      style={{ fontFamily: '"Manrope", Arial, sans-serif' }}
    >
      <div
        className={`flex h-[30px] shrink-0 items-center gap-1.5 px-3 ${
          dark ? "bg-[#1b1d21]" : "bg-[#e9e5de]"
        }`}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span
          className={`ml-3 rounded-md px-2.5 py-0.5 text-[10px] font-semibold ${
            dark ? "bg-black/40 text-zinc-400" : "bg-black/5 text-zinc-500"
          }`}
        >
          {url}
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/* Столбчатая диаграмма (высота в пикселях — не зависит от настроек шрифта) */
function Bars({ data, barClass }: { data: { l: string; v: number }[]; barClass: string }) {
  return (
    <div className="flex min-h-0 flex-1 items-end gap-3">
      {data.map((b) => (
        <div key={b.l} className="flex h-full min-h-0 flex-1 flex-col justify-end gap-1.5">
          <div
            className={`w-full rounded-t-md ${barClass}`}
            style={{ height: `${Math.round(b.v * 1.55)}px` }}
          />
          <span className="text-center text-[9px] text-zinc-500">{b.l}</span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  1. Эстейт CRM — воронка продаж агентства недвижимости             */
/* ------------------------------------------------------------------ */

const ESTATE_COLUMNS = [
  {
    name: "Новые",
    count: 12,
    dot: "bg-[#a3e635]",
    cards: [
      { t: "3-к квартира, Митино", s: "Сергей К. · 14,8 млн ₽", w: "w-[30%]" },
      { t: "Дом, Новая Рига", s: "Ольга М. · 32,5 млн ₽", w: "w-[15%]" },
      { t: "1-к квартира, Бутово", s: "Дмитрий А. · 8,1 млн ₽", w: "w-[22%]" },
    ],
  },
  {
    name: "Показ",
    count: 8,
    dot: "bg-sky-400",
    cards: [
      { t: "2-к квартира, Сокольники", s: "Ирина П. · 12,4 млн ₽", w: "w-[45%]" },
      { t: "Студия, Химки", s: "Антон В. · 6,2 млн ₽", w: "w-[55%]" },
      { t: "2-к квартира, Одинцово", s: "Наталья Г. · 9,7 млн ₽", w: "w-[38%]" },
    ],
  },
  {
    name: "Переговоры",
    count: 5,
    dot: "bg-amber-400",
    cards: [
      { t: "3-к квартира, Арбат", s: "Елена С. · 48,0 млн ₽", w: "w-[70%]" },
      { t: "Таунхаус, Барвиха", s: "Виктор Л. · 27,3 млн ₽", w: "w-[62%]" },
      { t: "Дом, Истра", s: "Мария Т. · 19,9 млн ₽", w: "w-[52%]" },
    ],
  },
  {
    name: "Договор",
    count: 3,
    dot: "bg-emerald-400",
    cards: [
      { t: "2-к квартира, Мытищи", s: "Павел Д. · 9,4 млн ₽", w: "w-[88%]" },
      { t: "Дом, Дмитров", s: "Светлана Р. · 16,8 млн ₽", w: "w-[92%]" },
      { t: "1-к квартира, Люберцы", s: "Артём Б. · 7,3 млн ₽", w: "w-[80%]" },
    ],
  },
];

function EstateCrm() {
  return (
    <Chrome url="эстейт.рф">
      <div className="flex h-full">
        <aside className="flex w-[146px] shrink-0 flex-col bg-[#0b0d10] p-3">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#a3e635] text-[12px] font-extrabold text-black">
              Э
            </span>
            <span className="text-[12px] font-bold text-white">Эстейт CRM</span>
          </div>
          <nav className="flex flex-col gap-0.5">
            {["Сделки", "Объекты", "Клиенты", "Отчёты", "Настройки"].map((n, i) => (
              <span
                key={n}
                className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold ${
                  i === 0 ? "bg-[#a3e635]/15 text-[#a3e635]" : "text-zinc-500"
                }`}
              >
                {n}
              </span>
            ))}
          </nav>
          <div className="mt-auto rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <div className="text-[9px] text-zinc-500">План продаж на май</div>
            <div className="mt-0.5 text-[14px] font-bold text-white">84%</div>
            <div className="mt-1.5 h-1 rounded-full bg-white/10">
              <div className="h-1 w-[84%] rounded-full bg-[#a3e635]" />
            </div>
          </div>
        </aside>
        <div className="min-w-0 flex-1 bg-[#101215] p-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[9px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
                Агентство недвижимости «ДомСтрой»
              </div>
              <div className="mt-0.5 text-[19px] font-bold text-white">Воронка продаж</div>
            </div>
            <span className="rounded-lg bg-[#a3e635] px-3 py-1.5 text-[11px] font-bold text-black">
              + Новая сделка
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-4 gap-2.5">
            {ESTATE_COLUMNS.map((col) => (
              <div key={col.name} className="rounded-xl border border-white/[0.06] bg-[#15181c] p-2">
                <div className="flex items-center justify-between px-1 pb-2">
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold text-zinc-300">
                    <span className={`h-1.5 w-1.5 rounded-full ${col.dot}`} />
                    {col.name}
                  </span>
                  <span className="text-[10px] font-bold text-zinc-500">{col.count}</span>
                </div>
                <div className="flex flex-col gap-2">
                  {col.cards.map((c) => (
                    <div key={c.t} className="rounded-lg border border-white/[0.05] bg-[#1b1f24] p-2.5">
                      <div className="text-[10.5px] leading-snug font-semibold text-white">{c.t}</div>
                      <div className="mt-1 text-[9px] text-zinc-500">{c.s}</div>
                      <div className="mt-2 h-[3px] rounded-full bg-white/10">
                        <div className={`h-[3px] rounded-full bg-[#a3e635] ${c.w}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  2. Логистик Про — CRM грузоперевозок                               */
/* ------------------------------------------------------------------ */

const SHIPMENTS = [
  { r: "Москва → Казань", id: "ТЛ-4821 · 16:40", s: "В пути", cls: "bg-sky-400/15 text-sky-300" },
  { r: "Санкт-Петербург → Москва", id: "ТЛ-4820 · 18:10", s: "Задерживается", cls: "bg-amber-400/15 text-amber-300" },
  { r: "Казань → Самара", id: "ТЛ-4818 · 19:25", s: "По графику", cls: "bg-emerald-400/15 text-emerald-300" },
];

function LogisticsCrm() {
  return (
    <Chrome url="транслогик.рф">
      <div className="flex h-full">
        <aside className="flex w-[146px] shrink-0 flex-col bg-[#0a1118] p-3">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#38bdf8] text-[12px] font-extrabold text-[#06121c]">
              Т
            </span>
            <span className="text-[12px] font-bold text-white">ТрансЛогик</span>
          </div>
          <nav className="flex flex-col gap-0.5">
            {["Отгрузки", "Маршруты", "Транспорт", "Клиенты", "Склады"].map((n, i) => (
              <span
                key={n}
                className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold ${
                  i === 0 ? "bg-[#38bdf8]/15 text-[#38bdf8]" : "text-zinc-500"
                }`}
              >
                {n}
              </span>
            ))}
          </nav>
          <div className="mt-auto flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#38bdf8]/20 text-[9px] font-bold text-[#38bdf8]">
              ИР
            </span>
            <div>
              <div className="text-[10px] font-semibold text-zinc-300">Ирина Р.</div>
              <div className="text-[8.5px] text-zinc-500">Диспетчер</div>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col bg-[#0d151d] p-4">
          <div className="flex shrink-0 items-start justify-between">
            <div>
              <div className="text-[9px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
                Транспортная компания «ТрансЛогик»
              </div>
              <div className="mt-0.5 text-[19px] font-bold text-white">Отгрузки на карте</div>
            </div>
            <span className="rounded-lg bg-[#38bdf8] px-3 py-1.5 text-[11px] font-bold text-[#06121c]">
              + Создать рейс
            </span>
          </div>

          <div className="mt-3 grid shrink-0 grid-cols-3 gap-2.5">
            {[
              { l: "В пути", v: "48", u: "машин", c: "text-[#38bdf8]" },
              { l: "Доставлено сегодня", v: "312", u: "заказов", c: "text-emerald-400" },
              { l: "Просрочено", v: "2", u: "рейса", c: "text-amber-400" },
            ].map((k) => (
              <div key={k.l} className="rounded-xl border border-white/[0.06] bg-[#121c26] px-3 py-2.5">
                <div className="text-[9px] font-semibold tracking-wider text-zinc-500 uppercase">{k.l}</div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className={`text-[18px] font-bold ${k.c}`}>{k.v}</span>
                  <span className="text-[9.5px] text-zinc-500">{k.u}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex min-h-0 flex-1 gap-2.5">
            <div className="relative min-w-0 flex-1 overflow-hidden rounded-xl border border-white/[0.06] bg-[#0b141c]">
              <svg viewBox="0 0 600 240" preserveAspectRatio="none" className="h-full w-full">
                <g stroke="#16283a" strokeWidth="1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                    <line key={i} x1={i * 50} y1="0" x2={i * 50} y2="240" />
                  ))}
                  {[1, 2, 3, 4].map((i) => (
                    <line key={`h${i}`} x1="0" y1={i * 48} x2="600" y2={i * 48} />
                  ))}
                </g>
                <path
                  d="M 85 176 C 170 168, 240 96, 352 104 S 450 168, 486 150"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  strokeDasharray="7 6"
                />
                <circle cx="85" cy="176" r="4" fill="#38bdf8" />
                <circle cx="352" cy="104" r="4" fill="#38bdf8" />
                <circle cx="486" cy="150" r="4" fill="#a3e635" />
              </svg>
              <span className="absolute top-[62%] left-[8%] flex items-center gap-1 rounded-md bg-[#0b141c]/90 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" /> Москва
              </span>
              <span className="absolute top-[33%] left-[52%] flex items-center gap-1 rounded-md bg-[#0b141c]/90 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" /> Казань
              </span>
              <span className="absolute top-[54%] left-[74%] flex items-center gap-1 rounded-md bg-[#0b141c]/90 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a3e635]" /> Самара
              </span>
              <span className="absolute top-2.5 left-3 text-[9px] font-semibold text-zinc-500">Загрузка маршрутов</span>
            </div>

            <div className="flex w-[212px] shrink-0 flex-col rounded-xl border border-white/[0.06] bg-[#121c26] p-2.5">
              <div className="px-1 pb-1.5 text-[11px] font-bold text-white">Ближайшие доставки</div>
              <div className="flex flex-col gap-1.5">
                {SHIPMENTS.map((s) => (
                  <div key={s.r} className="rounded-lg bg-white/[0.04] p-2">
                    <div className="text-[10px] leading-snug font-semibold text-white">{s.r}</div>
                    <div className="mt-0.5 flex items-center justify-between gap-1">
                      <span className="text-[8.5px] text-zinc-500">{s.id}</span>
                      <span className={`rounded px-1.5 py-0.5 text-[8px] font-bold ${s.cls}`}>{s.s}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  3. Мезон — интернет-магазин одежды                                  */
/* ------------------------------------------------------------------ */

const FASHION_PRODUCTS = [
  { n: "Платье льняное", p: "8 900 ₽", sw: "bg-[#d9c7ae]" },
  { n: "Жакет оверсайз", p: "12 400 ₽", sw: "bg-[#8b8f6a]" },
  { n: "Брюки палаццо", p: "7 500 ₽", sw: "bg-[#2b2a2a]" },
];

function MaisonShop() {
  return (
    <Chrome url="мезон.рф" dark={false}>
      <div className="flex h-full flex-col bg-[#f4efe8] text-[#1d1a16]">
        <header className="flex shrink-0 items-center justify-between px-6 py-4">
          <span className="font-display text-[16px] font-semibold tracking-[0.28em]">МЕЗОН</span>
          <nav className="flex gap-5 text-[11px] font-semibold text-[#6b6258]">
            <span>Коллекции</span>
            <span>Одежда</span>
            <span>Аксессуары</span>
            <span>О бренде</span>
          </nav>
          <span className="rounded-full border border-[#1d1a16]/20 px-3 py-1.5 text-[10px] font-bold">
            Корзина · 2
          </span>
        </header>

        <div className="flex min-h-0 flex-1 gap-5 px-6 pb-4">
          <div className="flex w-[46%] shrink-0 flex-col justify-center">
            <div className="text-[10px] font-bold tracking-[0.2em] text-[#a08a6f] uppercase">
              Весна — лето 2026
            </div>
            <div className="font-display mt-3 text-[27px] leading-[1.1] font-bold">Новая коллекция</div>
            <p className="mt-3 text-[12px] leading-relaxed text-[#6b6258]">
              Льняные платья, лёгкие жакеты и аксессуары ручной работы из натуральных тканей.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="rounded-full bg-[#1d1a16] px-4 py-2 text-[11px] font-bold text-[#f4efe8]">
                Смотреть
              </span>
              <span className="text-[11px] font-semibold underline underline-offset-4">О бренде</span>
            </div>
          </div>

          <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-linear-to-br from-[#e2d0b6] via-[#c9a97f] to-[#8a6f52]">
            <div className="absolute -right-8 -bottom-14 h-[200px] w-[170px] rounded-t-full bg-[#f0e7d9]/85" />
            <div className="absolute right-[86px] bottom-0 h-[128px] w-[72px] rounded-t-[36px] bg-[#3d3228]" />
            <div className="absolute right-[18px] bottom-0 h-[96px] w-[62px] rounded-t-[31px] bg-[#5b4a3a]" />
            <div className="absolute top-3 left-3 rounded-full bg-white/70 px-2.5 py-1 text-[9px] font-bold text-[#3d3228] backdrop-blur">
              Лукбук 2026
            </div>
          </div>
        </div>

        <div className="grid shrink-0 grid-cols-3 gap-3 px-6 pb-5">
          {FASHION_PRODUCTS.map((pr) => (
            <div key={pr.n} className="flex items-center gap-3 rounded-xl bg-white/70 p-2.5">
              <span className={`h-[52px] w-[44px] shrink-0 rounded-lg ${pr.sw}`} />
              <span>
                <span className="block text-[11px] font-semibold">{pr.n}</span>
                <span className="mt-0.5 block text-[11px] font-bold text-[#a08a6f]">{pr.p}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  4. Ресторан «Север»                                                 */
/* ------------------------------------------------------------------ */

const SEVER_MENU = [
  { n: "Гребешок с икрой", d: "северные ягоды, соус из укропа", p: "1 290 ₽" },
  { n: "Оленина с брусникой", d: "томлёная 6 часов, пюре из сельдерея", p: "1 890 ₽" },
  { n: "Уха из сига", d: "на прозрачном бульоне, с расстегаем", p: "690 ₽" },
];

function SeverRestaurant() {
  return (
    <Chrome url="север.рф">
      <div className="relative flex h-full flex-col overflow-hidden bg-[#14100d] text-[#f4ece2]">
        <div className="pointer-events-none absolute -top-24 -right-24 h-[380px] w-[380px] rounded-full bg-[#c98a4b]/25 blur-3xl" />
        <header className="relative flex shrink-0 items-center justify-between px-6 py-4">
          <span className="font-display text-[19px] font-bold tracking-[0.22em] text-[#e8b06a]">СЕВЕР</span>
          <nav className="flex gap-5 text-[11px] font-semibold text-[#c9bfb2]">
            <span>Меню</span>
            <span>Зал</span>
            <span>О ресторане</span>
            <span>Контакты</span>
          </nav>
          <span className="rounded-full border border-[#e8b06a]/50 px-3.5 py-1.5 text-[10px] font-bold text-[#e8b06a]">
            Забронировать стол
          </span>
        </header>

        <div className="relative flex min-h-0 flex-1 items-center gap-6 px-6 pb-8">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-bold tracking-[0.22em] text-[#e8b06a] uppercase">
              Северная кухня · Москва
            </div>
            <div className="font-display mt-4 text-[29px] leading-[1.12] font-bold">
              Вкус севера в каждом блюде
            </div>
            <p className="mt-4 max-w-[330px] text-[12px] leading-relaxed text-[#b8ab9c]">
              Дикая рыба, лесные ягоды и оленина. Авторское меню от шефа и атмосфера тёплого зала.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span className="rounded-full bg-[#e8b06a] px-4 py-2 text-[11px] font-bold text-[#1a1208]">
                Забронировать стол
              </span>
              <span className="rounded-full border border-white/15 px-4 py-2 text-[11px] font-bold">
                Смотреть меню
              </span>
            </div>
            <div className="mt-5 text-[10px] text-[#8d8175]">
              Москва, ул. Северная, 7 · ежедневно с 12:00 до 00:00
            </div>
          </div>

          <div className="w-[248px] shrink-0 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold">Из меню</span>
              <span className="text-[9px] font-semibold tracking-[0.14em] text-[#e8b06a] uppercase">
                Выбор шефа
              </span>
            </div>
            <div className="mt-3 flex flex-col gap-3.5">
              {SEVER_MENU.map((it) => (
                <div key={it.n}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[11.5px] font-semibold">{it.n}</span>
                    <span className="text-[11.5px] font-bold whitespace-nowrap text-[#e8b06a]">{it.p}</span>
                  </div>
                  <div className="mt-0.5 text-[9.5px] leading-snug text-[#9b8f82]">{it.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  5. Фитнес-клуб «Пульс»                                              */
/* ------------------------------------------------------------------ */

const PULS_SCHEDULE = [
  { t: "18:00", n: "Бокс", c: "Игорь С." },
  { t: "19:00", n: "Кроссфит", c: "Анна К." },
  { t: "20:30", n: "Йога", c: "Мария Л." },
  { t: "21:30", n: "Силовая", c: "Денис П." },
];

function PulsFitness() {
  return (
    <Chrome url="пульс.рф">
      <div className="relative flex h-full flex-col overflow-hidden bg-[#0b0d0b] text-white">
        <div className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[300px] rotate-12 bg-[#a3e635]/10 blur-2xl" />
        <header className="relative flex shrink-0 items-center justify-between px-6 py-4">
          <span className="font-display text-[20px] font-bold tracking-[0.16em] text-[#a3e635]">ПУЛЬС</span>
          <nav className="flex gap-5 text-[11px] font-semibold text-zinc-400">
            <span>Расписание</span>
            <span>Абонементы</span>
            <span>Тренеры</span>
            <span>Контакты</span>
          </nav>
          <span className="rounded-lg bg-[#a3e635] px-3.5 py-1.5 text-[10px] font-bold text-black">Записаться</span>
        </header>

        <div className="relative flex min-h-0 flex-1 items-center gap-6 px-6 pb-8">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-bold tracking-[0.22em] text-[#a3e635] uppercase">
              Фитнес-клуб · 3 зала · Москва
            </div>
            <div className="font-display mt-4 text-[31px] leading-[1.08] font-bold">
              Твой ритм.
              <br />
              Твоя форма.
            </div>
            <p className="mt-4 max-w-[320px] text-[12px] leading-relaxed text-zinc-400">
              Персональные тренировки, групповые занятия и бассейн. Первое занятие — бесплатно.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span className="rounded-full bg-[#a3e635] px-4 py-2 text-[11px] font-bold text-black">
                Купить абонемент
              </span>
              <span className="rounded-full border border-white/15 px-4 py-2 text-[11px] font-bold">
                Расписание
              </span>
            </div>
            <div className="mt-6 flex gap-7">
              {[
                { v: "40+", l: "занятий в неделю" },
                { v: "12", l: "тренеров" },
                { v: "7:00–23:00", l: "без выходных" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-[17px] font-bold text-[#a3e635]">{s.v}</div>
                  <div className="mt-0.5 text-[9.5px] text-zinc-500">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-[250px] shrink-0 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold">Сегодня в зале</span>
              <span className="text-[9px] font-bold text-[#a3e635]">Расписание</span>
            </div>
            <div className="mt-3 flex flex-col gap-2">
              {PULS_SCHEDULE.map((s) => (
                <div key={s.t} className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-3 py-2">
                  <span className="w-[34px] shrink-0 text-[11px] font-bold text-[#a3e635]">{s.t}</span>
                  <span className="min-w-0 flex-1 truncate text-[11px] font-semibold">{s.n}</span>
                  <span className="shrink-0 text-[9.5px] text-zinc-500">{s.c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  6. Клиника «МедЛайн»                                                */
/* ------------------------------------------------------------------ */

const MEDLINE_DOCTORS = [
  { i: "АС", n: "Анна Смирнова", r: "Терапевт · стаж 12 лет" },
  { i: "ИЛ", n: "Игорь Лебедев", r: "Кардиолог · стаж 18 лет" },
  { i: "МО", n: "Мария Орлова", r: "Педиатр · стаж 9 лет" },
];

function MedlineClinic() {
  return (
    <Chrome url="медлайн.рф" dark={false}>
      <div className="flex h-full flex-col bg-[#f2faf8] text-[#0f2e2b]">
        <header className="flex shrink-0 items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0f766e] text-[14px] font-bold text-white">
              +
            </span>
            <span className="text-[14px] font-bold">МедЛайн</span>
          </div>
          <nav className="flex gap-5 text-[11px] font-semibold text-[#4b6b66]">
            <span>Врачи</span>
            <span>Анализы</span>
            <span>О клинике</span>
            <span>Цены</span>
          </nav>
          <span className="rounded-full bg-[#0f766e] px-3.5 py-1.5 text-[10px] font-bold text-white">
            Записаться
          </span>
        </header>

        <div className="flex min-h-0 flex-1 gap-6 px-6 pb-4">
          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <div className="text-[10px] font-bold tracking-[0.2em] text-[#0f766e] uppercase">
              Клиника в центре города
            </div>
            <div className="font-display mt-3 text-[27px] leading-[1.14] font-bold">
              Забота о здоровье без очередей
            </div>
            <p className="mt-3 max-w-[340px] text-[12px] leading-relaxed text-[#4b6b66]">
              Терапевты и узкие специалисты, анализы за один день и онлайн-запись без звонков.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="rounded-full bg-[#0f766e] px-4 py-2 text-[11px] font-bold text-white">
                Записаться к врачу
              </span>
              <span className="text-[11px] font-semibold text-[#0f766e] underline underline-offset-4">
                Все врачи
              </span>
            </div>
            <div className="mt-4 text-[10px] text-[#6b8a84]">
              Приём с 8:00 до 21:00 · ул. Лесная, 12
            </div>
          </div>

          <div className="w-[246px] shrink-0 self-center rounded-2xl border border-[#0f766e]/10 bg-white p-4 shadow-lg">
            <div className="text-[12px] font-bold">Запись к врачу</div>
            <div className="mt-3 flex flex-col gap-2">
              <div className="rounded-lg border border-[#0f766e]/15 px-2.5 py-2">
                <div className="text-[8.5px] text-[#6b8a84]">Специальность</div>
                <div className="text-[11px] font-semibold">Терапевт</div>
              </div>
              <div className="rounded-lg border border-[#0f766e]/15 px-2.5 py-2">
                <div className="text-[8.5px] text-[#6b8a84]">Дата</div>
                <div className="text-[11px] font-semibold">12 мая, вторник</div>
              </div>
              <div>
                <div className="mb-1.5 text-[8.5px] text-[#6b8a84]">Время</div>
                <div className="flex gap-1.5">
                  <span className="rounded-md bg-[#0f766e] px-2.5 py-1 text-[10px] font-bold text-white">14:30</span>
                  <span className="rounded-md border border-[#0f766e]/15 px-2.5 py-1 text-[10px] font-semibold text-[#4b6b66]">
                    16:00
                  </span>
                  <span className="rounded-md border border-[#0f766e]/15 px-2.5 py-1 text-[10px] font-semibold text-[#4b6b66]">
                    18:45
                  </span>
                </div>
              </div>
              <span className="mt-1 rounded-lg bg-[#0f766e] py-2 text-center text-[11px] font-bold text-white">
                Записаться
              </span>
            </div>
          </div>
        </div>

        <div className="grid shrink-0 grid-cols-3 gap-3 px-6 pb-5">
          {MEDLINE_DOCTORS.map((d) => (
            <div key={d.n} className="flex items-center gap-2.5 rounded-xl border border-[#0f766e]/10 bg-white px-3 py-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0f766e]/10 text-[10px] font-bold text-[#0f766e]">
                {d.i}
              </span>
              <span>
                <span className="block text-[11px] font-semibold">{d.n}</span>
                <span className="mt-0.5 block text-[9px] text-[#6b8a84]">{d.r}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  7. СтройГрупп — строительная компания                               */
/* ------------------------------------------------------------------ */

function StroyGroup() {
  return (
    <Chrome url="стройгрупп.рф">
      <div className="flex h-full flex-col bg-[#161616] text-white">
        <header className="flex shrink-0 items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f59e0b] text-[12px] font-extrabold text-[#161616]">
              С
            </span>
            <span className="font-display text-[13px] font-bold tracking-[0.08em]">СТРОЙГРУПП</span>
          </div>
          <nav className="flex gap-5 text-[11px] font-semibold text-zinc-400">
            <span>Объекты</span>
            <span>Услуги</span>
            <span>О компании</span>
            <span>Контакты</span>
          </nav>
          <span className="rounded-lg bg-[#f59e0b] px-3.5 py-1.5 text-[10px] font-bold text-[#1a1208]">
            Рассчитать проект
          </span>
        </header>

        <div className="flex min-h-0 flex-1 gap-6 px-6">
          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <div className="text-[10px] font-bold tracking-[0.2em] text-[#f59e0b] uppercase">
              Строительство домов под ключ
            </div>
            <div className="font-display mt-3 text-[27px] leading-[1.12] font-bold">
              Строим дома, в которых живут
            </div>
            <p className="mt-3 max-w-[330px] text-[12px] leading-relaxed text-zinc-400">
              Проектируем, строим и сдаём под ключ. Фиксированная смета и гарантия пять лет.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="rounded-full bg-[#f59e0b] px-4 py-2 text-[11px] font-bold text-[#1a1208]">
                Рассчитать стоимость
              </span>
              <span className="rounded-full border border-white/15 px-4 py-2 text-[11px] font-bold">
                Наши объекты
              </span>
            </div>
          </div>

          <div className="flex w-[280px] shrink-0 items-end justify-center gap-2">
            {[
              { h: "h-[150px]", w: "w-[92px]", cols: "grid-cols-4", n: 16, hot: 5 },
              { h: "h-[215px]", w: "w-[104px]", cols: "grid-cols-4", n: 28, hot: 7 },
              { h: "h-[120px]", w: "w-[80px]", cols: "grid-cols-3", n: 12, hot: 4 },
            ].map((b, bi) => (
              <div key={bi} className={`${b.h} ${b.w} rounded-t-md ${bi === 1 ? "bg-[#2e2e2e]" : "bg-[#222222]"} p-2`}>
                <div className={`grid ${b.cols} gap-[4px]`}>
                  {Array.from({ length: b.n }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-[13px] rounded-[2px] ${i % b.hot === bi ? "bg-[#f59e0b]/70" : "bg-white/10"}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid shrink-0 grid-cols-3 gap-3 px-6 py-4">
          {[
            { v: "120+", l: "домов сдано" },
            { v: "17 лет", l: "на рынке" },
            { v: "5 лет", l: "гарантия" },
          ].map((s) => (
            <div key={s.l} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5">
              <div className="font-display text-[17px] font-bold text-[#f59e0b]">{s.v}</div>
              <div className="mt-0.5 text-[9.5px] text-zinc-400">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  8. Салон красоты «Луна»                                             */
/* ------------------------------------------------------------------ */

const LUNA_PRICES = [
  { n: "Стрижка и укладка", p: "3 500 ₽" },
  { n: "Окрашивание в один тон", p: "7 800 ₽" },
  { n: "Уход за лицом", p: "4 200 ₽" },
  { n: "Маникюр с покрытием", p: "3 100 ₽" },
];

function LunaSalon() {
  return (
    <Chrome url="луна.рф" dark={false}>
      <div className="relative flex h-full flex-col overflow-hidden bg-[#f6ebe6] text-[#3a2a26]">
        <div className="pointer-events-none absolute -right-20 -bottom-24 h-[300px] w-[300px] rounded-full bg-[#e7cfc5]/70 blur-2xl" />
        <header className="relative flex shrink-0 items-center justify-between px-6 py-4">
          <span className="font-display text-[19px] font-bold tracking-[0.12em] text-[#7a4a3c]">Луна</span>
          <nav className="flex gap-5 text-[11px] font-semibold text-[#8a726a]">
            <span>Услуги</span>
            <span>Мастера</span>
            <span>Акции</span>
            <span>Контакты</span>
          </nav>
          <span className="rounded-full bg-[#7a4a3c] px-3.5 py-1.5 text-[10px] font-bold text-white">
            Записаться онлайн
          </span>
        </header>

        <div className="relative flex min-h-0 flex-1 items-center gap-6 px-6 pb-6">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-bold tracking-[0.22em] text-[#a8766a] uppercase">
              Салон красоты · Москва
            </div>
            <div className="font-display mt-3 text-[30px] leading-[1.12] font-bold">Красота в деталях</div>
            <p className="mt-3 max-w-[320px] text-[12px] leading-relaxed text-[#8a726a]">
              Парикмахеры, ногтевой сервис и уход за лицом. Мастера со стажем от семи лет и премиальные материалы.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="rounded-full bg-[#7a4a3c] px-4 py-2 text-[11px] font-bold text-white">
                Записаться онлайн
              </span>
              <span className="text-[11px] font-semibold text-[#7a4a3c] underline underline-offset-4">
                Наши мастера
              </span>
            </div>
          </div>

          <div className="w-[258px] shrink-0 rounded-2xl border border-[#7a4a3c]/10 bg-white/80 p-4 shadow-lg backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold">Популярные услуги</span>
              <span className="text-[9px] font-bold text-[#a8766a]">Прайс</span>
            </div>
            <div className="mt-3 flex flex-col gap-2.5">
              {LUNA_PRICES.map((p) => (
                <div key={p.n} className="flex items-end gap-2">
                  <span className="text-[11px] font-semibold text-[#5b453e]">{p.n}</span>
                  <span className="min-w-0 flex-1 border-b border-dotted border-[#c9b3ab] pb-[3px]" />
                  <span className="text-[11px] font-bold whitespace-nowrap text-[#7a4a3c]">{p.p}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-lg bg-[#f6ebe6] px-3 py-2 text-[9.5px] text-[#8a726a]">
              Ближайшее окно: сегодня, 17:30
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  9. Аналитика Плюс — BI-дашборд агентства                            */
/* ------------------------------------------------------------------ */

const ANALYTICS_KPI = [
  { l: "Лиды", v: "1 284", d: "+12%", up: true },
  { l: "Стоимость лида", v: "412 ₽", d: "−8%", up: false },
  { l: "Расходы", v: "2,4 млн ₽", d: "+5%", up: false },
  { l: "Заявки", v: "356", d: "+9%", up: true },
];

const ANALYTICS_BARS = [
  { l: "1 нед", v: 42 },
  { l: "2 нед", v: 56 },
  { l: "3 нед", v: 48 },
  { l: "4 нед", v: 72 },
  { l: "5 нед", v: 64 },
  { l: "6 нед", v: 86 },
  { l: "7 нед", v: 94 },
];

const ANALYTICS_CHANNELS = [
  { n: "Яндекс Директ", v: 42 },
  { n: "ВКонтакте", v: 28 },
  { n: "Telegram", v: 19 },
  { n: "Поиск и SEO", v: 11 },
];

function AnalyticsPlus() {
  return (
    <Chrome url="аналитика-плюс.рф">
      <div className="flex h-full flex-col bg-[#0d1117] p-4 text-white">
        <header className="flex shrink-0 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#a3e635] text-[11px] font-extrabold text-black">
              А+
            </span>
            <span className="text-[13px] font-bold">Аналитика Плюс</span>
          </div>
          <nav className="flex gap-1 text-[11px] font-semibold">
            {["Сводка", "Клиенты", "Отчёты", "Команда"].map((n, i) => (
              <span key={n} className={`rounded-lg px-2.5 py-1.5 ${i === 0 ? "bg-white/10 text-white" : "text-zinc-500"}`}>
                {n}
              </span>
            ))}
          </nav>
          <span className="rounded-lg border border-white/10 px-3 py-1.5 text-[10px] font-semibold text-zinc-400">
            Май 2026
          </span>
        </header>

        <div className="mt-3.5 grid shrink-0 grid-cols-4 gap-2.5">
          {ANALYTICS_KPI.map((k) => (
            <div key={k.l} className="rounded-xl border border-white/[0.07] bg-[#141b23] p-3">
              <div className="text-[9px] font-semibold tracking-wider text-zinc-500 uppercase">{k.l}</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-[17px] font-bold text-white">{k.v}</span>
                <span className={`text-[9.5px] font-bold ${k.up ? "text-[#a3e635]" : "text-zinc-400"}`}>{k.d}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex min-h-0 flex-1 gap-2.5">
          <div className="flex min-w-0 flex-1 flex-col rounded-xl border border-white/[0.07] bg-[#141b23] p-4">
            <div className="flex shrink-0 items-center justify-between">
              <span className="text-[12px] font-bold">Лиды по неделям</span>
              <span className="flex items-center gap-1.5 text-[9.5px] text-zinc-500">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a3e635]" /> Май 2026
              </span>
            </div>
            <div className="mt-3 flex min-h-0 flex-1 flex-col">
              <Bars
                data={ANALYTICS_BARS}
                barClass="bg-linear-to-t from-[#a3e635]/30 to-[#a3e635]"
              />
            </div>
          </div>

          <div className="w-[224px] shrink-0 rounded-xl border border-white/[0.07] bg-[#141b23] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold">Каналы</span>
              <span className="text-[9px] text-zinc-500">доля лидов</span>
            </div>
            <div className="mt-4 flex flex-col gap-3.5">
              {ANALYTICS_CHANNELS.map((c) => (
                <div key={c.n}>
                  <div className="flex items-baseline justify-between text-[10.5px]">
                    <span className="font-semibold text-zinc-300">{c.n}</span>
                    <span className="font-bold text-white">{c.v}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-white/10">
                    <div className="h-1.5 rounded-full bg-[#a78bfa]" style={{ width: `${c.v}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  10. ТехноМаркет — интернет-магазин электроники                      */
/* ------------------------------------------------------------------ */

const TECHNO_PRODUCTS = [
  { icon: Smartphone, n: "Смартфон 256 ГБ", s: "128 Мп · 5G", p: "54 990 ₽", old: "59 990 ₽" },
  { icon: Laptop, n: "Ноутбук 16 ГБ", s: "15,6 дюйма · IPS · 512 ГБ", p: "79 990 ₽", old: "89 990 ₽" },
  { icon: Headphones, n: "Наушники беспроводные", s: "Шумоподавление", p: "12 990 ₽", old: "15 990 ₽" },
  { icon: Tv, n: "Телевизор 55 дюймов", s: "4K · Смарт ТВ", p: "63 990 ₽", old: "72 990 ₽" },
];

function TechnoMarket() {
  return (
    <Chrome url="техномаркет.рф" dark={false}>
      <div className="flex h-full flex-col bg-[#f4f6fb] text-[#101828]">
        <header className="flex shrink-0 items-center gap-4 bg-white px-6 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563eb] text-[13px] font-extrabold text-white">
              Т
            </span>
            <span className="text-[14px] font-bold">ТехноМаркет</span>
          </div>
          <div className="flex flex-1 items-center gap-2 rounded-lg bg-[#f4f6fb] px-3 py-2 text-[11px] text-zinc-400">
            <Search className="h-3.5 w-3.5 shrink-0" />
            Найти товар…
          </div>
          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#344054]">
            <ShoppingCart className="h-4 w-4" /> Корзина · 3
          </div>
        </header>

        <div className="flex shrink-0 gap-2 px-6 pt-3.5 text-[10.5px] font-semibold">
          {["Смартфоны", "Ноутбуки", "Телевизоры", "Наушники", "Умный дом", "Акции"].map((c, i) => (
            <span
              key={c}
              className={`rounded-full px-3 py-1.5 ${i === 0 ? "bg-[#2563eb] text-white" : "bg-white text-[#475467]"}`}
            >
              {c}
            </span>
          ))}
        </div>

        <div className="mx-6 mt-3.5 flex shrink-0 items-center justify-between rounded-xl bg-linear-to-r from-[#1d4ed8] to-[#3b82f6] px-4 py-3 text-white">
          <div>
            <div className="text-[14px] font-bold">Рассрочка 0% на всю технику</div>
            <div className="mt-0.5 text-[10px] text-white/75">
              Оформите онлайн за две минуты — без первого взноса
            </div>
          </div>
          <span className="rounded-lg bg-white px-3 py-1.5 text-[10px] font-bold text-[#1d4ed8]">Подробнее</span>
        </div>

        <div className="mt-3.5 grid min-h-0 flex-1 grid-cols-4 gap-3 px-6 pb-5">
          {TECHNO_PRODUCTS.map((pr) => {
            const Icon = pr.icon;
            return (
              <div key={pr.n} className="flex flex-col rounded-xl border border-[#eaecf0] bg-white p-3">
                <div className="flex h-[92px] shrink-0 items-center justify-center rounded-lg bg-[#eef2fb]">
                  <Icon className="h-11 w-11 text-[#2563eb]" strokeWidth={1.5} />
                </div>
                <div className="mt-2.5 text-[11px] leading-snug font-semibold">{pr.n}</div>
                <div className="mt-0.5 text-[9px] text-zinc-500">{pr.s}</div>
                <div className="mt-auto pt-2">
                  <div className="text-[13px] font-bold">{pr.p}</div>
                  <div className="text-[9px] text-zinc-400 line-through">{pr.old}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  11. КодШкола — платформа онлайн-обучения                            */
/* ------------------------------------------------------------------ */

const KODSHKOLA_COURSES = [
  { n: "Python с нуля", s: "12 уроков · 3 проекта", tag: "Для начинающих" },
  { n: "Веб-разработка", s: "24 урока · 5 проектов", tag: "Профессия" },
  { n: "Аналитика данных", s: "16 уроков · 2 проекта", tag: "Продвинутый" },
];

function KodShkola() {
  return (
    <Chrome url="кодшкола.рф">
      <div className="relative flex h-full flex-col overflow-hidden bg-[#12102a] text-white">
        <div className="pointer-events-none absolute -top-24 -left-20 h-[360px] w-[360px] rounded-full bg-[#7c3aed]/25 blur-3xl" />
        <header className="relative flex shrink-0 items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-8 items-center justify-center rounded-md bg-[#a78bfa] text-[11px] font-extrabold text-[#12102a]">
              {"</>"}
            </span>
            <span className="text-[14px] font-bold">КодШкола</span>
          </div>
          <nav className="flex gap-5 text-[11px] font-semibold text-[#a9a3c9]">
            <span>Курсы</span>
            <span>Преподаватели</span>
            <span>Отзывы</span>
            <span>Контакты</span>
          </nav>
          <span className="rounded-lg bg-[#a78bfa] px-3.5 py-1.5 text-[10px] font-bold text-[#12102a]">Войти</span>
        </header>

        <div className="relative flex min-h-0 flex-1 items-center gap-6 px-6 pb-3">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-bold tracking-[0.22em] text-[#a78bfa] uppercase">
              Онлайн-школа программирования
            </div>
            <div className="font-display mt-3 text-[27px] leading-[1.14] font-bold">
              Освойте профессию онлайн
            </div>
            <p className="mt-3 max-w-[330px] text-[12px] leading-relaxed text-[#a9a3c9]">
              Курсы с наставниками, практикой и помощью в трудоустройстве. Учитесь в своём темпе.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="rounded-full bg-[#a78bfa] px-4 py-2 text-[11px] font-bold text-[#12102a]">
                Выбрать курс
              </span>
              <span className="rounded-full border border-white/15 px-4 py-2 text-[11px] font-bold">
                Программа обучения
              </span>
            </div>
          </div>

          <div className="w-[250px] shrink-0 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
            <div className="flex items-center justify-between text-[10px] text-[#a9a3c9]">
              <span>Мой курс</span>
              <span>68%</span>
            </div>
            <div className="mt-1.5 text-[13px] font-bold">Веб-разработка</div>
            <div className="mt-3 h-1.5 rounded-full bg-white/10">
              <div className="h-1.5 w-[68%] rounded-full bg-[#a78bfa]" />
            </div>
            <div className="mt-2 text-[10px] text-[#a9a3c9]">Урок 14 из 24 · сдано 9 заданий</div>
            <div className="mt-3 rounded-xl bg-white/[0.05] p-3">
              <div className="text-[9px] text-[#8d86b3]">Следующий урок</div>
              <div className="mt-0.5 text-[11px] font-semibold">Работа с API и запросы</div>
              <div className="mt-2.5 rounded-lg bg-[#a78bfa] py-1.5 text-center text-[10.5px] font-bold text-[#12102a]">
                Продолжить обучение
              </div>
            </div>
          </div>
        </div>

        <div className="relative grid shrink-0 grid-cols-3 gap-3 px-6 pb-5">
          {KODSHKOLA_COURSES.map((c) => (
            <div key={c.n} className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
              <div className="text-[9px] font-bold text-[#a78bfa]">{c.tag}</div>
              <div className="mt-1.5 text-[12px] font-bold">{c.n}</div>
              <div className="mt-0.5 text-[9.5px] text-[#8d86b3]">{c.s}</div>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  12. Финансы — внутренняя система учёта                              */
/* ------------------------------------------------------------------ */

const FINANCE_KPI = [
  { l: "Бюджет на май", v: "12,8 млн ₽" },
  { l: "Расходы", v: "8,4 млн ₽" },
  { l: "Остаток", v: "4,4 млн ₽" },
];

const FINANCE_WEEKS = [
  { l: "1 нед", v: 48 },
  { l: "2 нед", v: 62 },
  { l: "3 нед", v: 55 },
  { l: "4 нед", v: 76 },
  { l: "5 нед", v: 68 },
  { l: "6 нед", v: 84 },
];

const FINANCE_DEPTS = [
  { n: "Разработка", s: "3,2 млн ₽", w: "w-[80%]" },
  { n: "Маркетинг", s: "2,1 млн ₽", w: "w-[58%]" },
  { n: "Продажи", s: "1,8 млн ₽", w: "w-[46%]" },
  { n: "Офис", s: "0,9 млн ₽", w: "w-[24%]" },
];

function FinanceDash() {
  return (
    <Chrome url="финансы.рф" dark={false}>
      <div className="flex h-full bg-[#f3f5f4] text-[#10201b]">
        <aside className="flex w-[150px] shrink-0 flex-col border-r border-[#e3e9e7] bg-white p-3">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#16a34a] text-[12px] font-extrabold text-white">
              Ф
            </span>
            <span className="text-[12px] font-bold">Финансы</span>
          </div>
          <nav className="flex flex-col gap-0.5">
            {["Бюджеты", "Счета", "Платежи", "Отчёты", "Отделы"].map((n, i) => (
              <span
                key={n}
                className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold ${
                  i === 0 ? "bg-[#16a34a]/10 text-[#15803d]" : "text-zinc-500"
                }`}
              >
                {n}
              </span>
            ))}
          </nav>
          <div className="mt-auto flex items-center gap-2 rounded-lg border border-[#e3e9e7] p-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#16a34a]/10 text-[9px] font-bold text-[#15803d]">
              ОЛ
            </span>
            <div>
              <div className="text-[10px] font-semibold text-zinc-700">Ольга Л.</div>
              <div className="text-[8.5px] text-zinc-500">Финдиректор</div>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col p-4">
          <div className="flex shrink-0 items-start justify-between">
            <div>
              <div className="text-[9px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
                Финансовая система компании
              </div>
              <div className="mt-0.5 text-[19px] font-bold">Бюджет на май 2026</div>
            </div>
            <span className="rounded-lg bg-[#10201b] px-3 py-1.5 text-[11px] font-bold text-white">
              + Платёж
            </span>
          </div>

          <div className="mt-3 grid shrink-0 grid-cols-3 gap-2.5">
            {FINANCE_KPI.map((k, i) => (
              <div key={k.l} className="rounded-xl border border-[#e3e9e7] bg-white px-3 py-2.5">
                <div className="text-[9px] font-semibold tracking-wider text-zinc-500 uppercase">{k.l}</div>
                <div className="mt-0.5 text-[17px] font-bold">{k.v}</div>
                {i === 1 ? (
                  <div className="mt-1.5 h-1 rounded-full bg-zinc-100">
                    <div className="h-1 w-[66%] rounded-full bg-[#16a34a]" />
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-3 flex min-h-0 flex-1 gap-2.5">
            <div className="flex min-w-0 flex-1 flex-col rounded-xl border border-[#e3e9e7] bg-white p-4">
              <div className="flex shrink-0 items-center justify-between">
                <span className="text-[12px] font-bold">Динамика расходов</span>
                <span className="flex items-center gap-1.5 text-[9.5px] text-zinc-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" /> Май
                </span>
              </div>
              <div className="mt-3 flex min-h-0 flex-1 flex-col">
                <Bars data={FINANCE_WEEKS} barClass="bg-linear-to-t from-[#16a34a]/30 to-[#16a34a]" />
              </div>
            </div>

            <div className="w-[232px] shrink-0 rounded-xl border border-[#e3e9e7] bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold">По отделам</span>
                <span className="text-[9px] text-zinc-500">расходы</span>
              </div>
              <div className="mt-4 flex flex-col gap-3">
                {FINANCE_DEPTS.map((d) => (
                  <div key={d.n}>
                    <div className="flex items-baseline justify-between text-[10.5px]">
                      <span className="font-semibold text-zinc-700">{d.n}</span>
                      <span className="font-bold">{d.s}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-zinc-100">
                      <div className={`h-1.5 rounded-full bg-[#16a34a] ${d.w}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ------------------------------------------------------------------ */
/*  Реестр и масштабирование                                            */
/* ------------------------------------------------------------------ */

const PREVIEWS: Record<string, ComponentType> = {
  "estate-crm": EstateCrm,
  "logistics-crm": LogisticsCrm,
  "maison-shop": MaisonShop,
  "sever-restaurant": SeverRestaurant,
  "puls-fitness": PulsFitness,
  "medline-clinic": MedlineClinic,
  "stroygroup": StroyGroup,
  "luna-salon": LunaSalon,
  "analytics-plus": AnalyticsPlus,
  "techno-shop": TechnoMarket,
  "edupro": KodShkola,
  "finance-dash": FinanceDash,
};

export default function ProjectPreview({ id, label }: { id: string; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / 800);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const Preview = PREVIEWS[id];

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label ?? "Пример работы"}
      className="relative h-full w-full overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: 800, height: 500, transform: `scale(${scale})` }}
      >
        {Preview ? <Preview /> : null}
      </div>
    </div>
  );
}
