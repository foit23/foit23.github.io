# Foit_23 — сайт-профиль

Минималистичный одностраничный сайт: чёрный / белый / фиолетовый.
Чистые HTML, CSS и JavaScript — без сборки и зависимостей.

## Файлы

```
index.html   — разметка и все тексты
style.css    — стили, палитра в :root, адаптив
script.js    — копирование ника, год в футере, подсветка за курсором
404.html     — редирект на главную
.nojekyll    — отключает Jekyll на GitHub Pages
```

## Как поменять содержимое

- **Ссылки** — в `index.html`, секция `id="links-title"`. Меняешь `href` и текст в `link-handle`.
- **Тексты** — в `<header class="hero">` (`.tagline`, `.bio`). Ник на главном экране — в `.title`.
- **Цвета** — в `style.css`, блок `:root`: `--bg`, `--accent`, `--text`, `--muted`.
- **Discord** — кнопка копирует ник `@foit_23.` (в `index.html` атрибут `data-copy`).

## Публикация на GitHub Pages

1. Создай репозиторий, например `foit23.github.io` (тогда сайт будет на `https://foit23.github.io`)
   или с любым именем — тогда адрес `https://foit23.github.io/<имя-репо>`.
2. Залей файлы:

   ```bash
   git init
   git add .
   git commit -m "init: foit profile"
   git branch -M main
   git remote add origin https://github.com/<логин>/<репозиторий>.git
   git push -u origin main
   ```

3. В репозитории: **Settings → Pages → Source: Deploy from a branch → Branch: `main`, папка `/ (root)` → Save**.
4. Через минуту сайт откроется по адресу из GitHub.

## Локальный просмотр

Достаточно открыть `index.html` в браузере.
Если нужен сервер: `python -m http.server 8000` → `http://localhost:8000`.
