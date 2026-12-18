# Портфолио — Евгений · сайты и CRM под ключ

Одностраничный сайт-портфолио: 12 примеров работ (сайты, CRM-системы, интернет-магазины,
лендинги) с фильтрами, поиском и подробными карточками проектов. Собран на React + Vite + Tailwind CSS.

## Запуск локально

```bash
npm install
npm run dev        # разработка: http://localhost:5173
npm run build      # продакшн-сборка в папку dist/
```

## Как обновить работы и контакты

| Что поменять | Где |
| --- | --- |
| Работы: названия, описания, технологии, результаты | `src/data/projects.ts` |
| Telegram, телефон | `src/components/Header.tsx`, `Hero.tsx`, `Footer.tsx` |
| Имя, заголовок вкладки | `index.html`, `src/components/Hero.tsx` |
| Мини-макеты сайтов на превью работ | `src/components/ProjectPreview.tsx` |

После правок: `npm run build` и повторная публикация (`./deploy.sh`).

## Публикация на GitHub Pages

### Вариант 1 — вручную (рекомендуется)

1. Создай репозиторий на [github.com/new](https://github.com/new), например `portfolio`.
2. Привяжи репозиторий и отправь код:

   ```bash
   git remote add origin https://github.com/ТВОЙ_ЛОГИН/portfolio.git
   git push -u origin main
   ```

3. Опубликуй сайт:

   ```bash
   ./deploy.sh
   ```

4. В репозитории: **Settings → Pages → Branch: `gh-pages` → Save**.
   Через 1–2 минуты сайт откроется по адресу `https://ТВОЙ_ЛОГИН.github.io/portfolio/`.

### Вариант 2 — автодеплой через GitHub Actions

В репозитории: **Settings → Pages → Source: GitHub Actions**.
Теперь при каждом `git push` в `main` сайт будет пересобираться и обновляться автоматически
(воркфлоу: `.github/workflows/deploy.yml`).
