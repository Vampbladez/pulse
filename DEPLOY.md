# Памятка: Git + GitHub Pages с нуля

## 1. Инициализация репозитория (один раз)

```powershell
cd путь\к\проекту   # зайти в папку проекта
git init            # создать репозиторий
```

Если Git уже был инициализирован, увидишь `Reinitialized existing Git repository` — это нормально, ничего не сломалось.

## 2. Создать `.gitignore` (один раз)

В корне проекта создать файл `.gitignore` (имя начинается с точки). Для React/Vite-проекта:

```gitignore
node_modules
dist
dist-ssr
*.local

# логи
logs
*.log
npm-debug.log*

# редакторы
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
```

**Зачем:** Git не должен хранить зависимости и собранные файлы — они генерируются заново, а `node_modules` весит сотни мегабайт.

## 3. Первый коммит

```powershell
git status          # посмотреть, что Git видит
git add .           # добавить все файлы
git status          # проверить, что в списке нет node_modules и dist
git commit -m "chore: initialize repo with proper gitignore and initial code"
```

Правила сообщения: `<тип>: <описание>` маленькими буквами, повелительное наклонение, без точки. Типы: `feat` (новая функция), `fix` (баг), `chore` (служебное), `refactor`, `style`, `docs`, `ci`.

## 4. Отправить на GitHub (один раз)

1. На github.com → **New repository** → имя проекта → **без** README и .gitignore → Create.
2. Скопировать ссылку вида `https://github.com/ник/pulse.git`.
3. В терминале:

```powershell
git remote add origin <ССЫЛКА>   # привязать репозиторий
git remote -v                    # проверить связь (покажет fetch и push)
git push -u origin main          # отправить код
```

`-u` нужно только в первый раз — она запоминает, куда пушить. Дальше достаточно `git push`.

Если Git запросит авторизацию — использовать Personal Access Token с GitHub (не обычный пароль) или настроить SSH-ключи.

## 5. Настроить Vite под GitHub Pages (один раз)

В `vite.config.ts` добавить `base` с именем репозитория:

```ts
export default defineConfig({
  plugins: [react()],
  base: '/pulse/',
})
```

Без этого после деплоя сайт откроется белым экраном — самая частая ошибка.

## 6. Создать воркфлоу деплоя (один раз)

Создать файл `.github/workflows/deploy.yml`:

```yaml
name: Deploy static content to Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

## 7. Включить Pages (один раз)

На GitHub: **Settings → Pages → Source → GitHub Actions**. Готовые шаблоны (Jekyll, Static HTML) не выбирать — нужен свой файл из шага 6.

## 8. Закоммитить и запушить настройку

```powershell
git add .github vite.config.ts
git commit -m "ci: add GitHub Pages deploy workflow"
git push
```

## 9. Проверить результат

- Вкладка **Actions** в репозитории → зелёная галочка ✅ через 1–3 минуты.
- Ссылка: `https://твой-ник.github.io/pulse/` (видна в Settings → Pages и в разделе Deployments).
- Красный крестик ❌ → открыть воркфлоу → открыть упавший шаг → читать лог.

---

## Ежедневный цикл (делается постоянно)

Каждый раз после изменений в коде:

```powershell
git add .
git commit -m "feat: add user search"    # или fix:, style:, chore:
git push
```

Сайт обновится сам — воркфлоу пересоберёт и опубликует проект.

---

## Если что-то пошло не так

| Симптом | Причина | Решение |
|---|---|---|
| `npm: выполнение сценариев отключено` | Политика безопасности PowerShell | `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` (один раз) |
| `The following paths are ignored` при `git add` | Файл в `.gitignore` | Обычно так и надо! Если правда нужно — `git add -f имя_файла` |
| `nothing to commit` | Нет изменений или не сделан `git add` | Проверить `git status` |
| Белый экран на сайте | Не задан `base` в `vite.config.ts` | Добавить `base: '/имя-репо/'` и перезапушить |
| 404 на сайте | Воркфлоу ещё не отработал или Pages не настроен | Подождать, проверить Actions и Settings → Pages |
| `Authentication failed` при push | GitHub не принимает пароли | Personal Access Token или SSH-ключ |
