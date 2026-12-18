#!/usr/bin/env bash
# Публикует собранный сайт на GitHub Pages (ветка gh-pages).
# Запускать после того, как репозиторий привязан: git remote add origin https://github.com/ЛОГИН/РЕПО.git

set -e

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "❌ Не привязан удалённый репозиторий. Сначала выполни:"
  echo "   git remote add origin https://github.com/ТВОЙ_ЛОГИН/portfolio.git"
  exit 1
fi

echo "📦 Собираю сайт..."
npm run build

echo "🚀 Публикую на GitHub Pages (ветка gh-pages)..."
npx -y gh-pages -d dist

echo ""
echo "✅ Готово! Теперь в репозитории открой:"
echo "   Settings → Pages → Branch: gh-pages → Save"
echo "Через 1–2 минуты сайт будет доступен по адресу вида:"
echo "   https://ТВОЙ_ЛОГИН.github.io/ИМЯ_РЕПОЗИТОРИЯ/"
