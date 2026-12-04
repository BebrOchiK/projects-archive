# PROJECT ARCHIVE

Вебзастосунок архіву проєктів і файлів команди на **React + TypeScript + Vite** (з `react-router-dom`) та серверною частиною на **Node.js** у **Docker** із двома ізольованими Docker Volumes.

## Архітектура та сховища
- **Frontend (`archive-frontend`)** - React + TypeScript + Vite, роздається через Nginx (порт `8080` на хості).
- **Backend (`archive-backend`)** - сервіс на Node.js (`backend/server.js`, порт `3000` у мережі `archive-net`).
- **Volume `archive-files-vol` (`/data/files`)** - файли проєктів та архіву.
- **Volume `archive-meta-vol` (`/data/meta`)** - метадані та стан застосунку (`archive-meta.json`).

## Функціонал

* **Список і фільтрація проєктів:** перегляд записів архіву, пошук за назвою, фільтрація за категоріями (`Specs`, `Design`, `Reports`, `Other`) та сортування за датою або назвою.
* **Створення та видалення:** додавання нового запису в архів і видалення непотрібних проєктів.
* **Картка проєкту та редагування:** перехід на сторінку окремого проєкту (`/projects/:slug`) із можливістю змінити назву, категорію, опис і відповідального.
* **Робота з API та станами інтерфейсу:** синхронізація даних через `/api/projects`, обробка станів завантаження та помилок запитів.

## Як пов'язаний з Docker

* **Багатоетапна збірка (`Dockerfile`):** фронтенд збирається в продакшн-бандл усередині контейнера на базі `node:20-alpine` (`npm run build`), а готові статичні файли віддаються через легкий образ `nginx:alpine`. Це дозволяє не встановлювати всі інструменти локально та економити місце на диску.
* **Запуск у складі стеку (`compose.yaml`):** сервіс фронтенду піднімається разом із бекендом і базою даних PostgreSQL у спільній мережі (`archive-net`), що спрощує запуск і перевірку всього застосунку однією командою (`docker compose up -d --build`).

## Структура `compose.yaml`

Файл `compose.yaml` описує весь багатоконтейнерний стек застосунку, щоб підіймати фронтенд, бекенд і базу даних узгоджено однією командою:

* **Сервіси (`services`):**
  * `db` — база даних на образі `postgres:17-alpine` із заданими параметрами підключення (ім'я бази, користувач, пароль).
  * `backend` — ASP.NET Core API, який збирається за власним `Dockerfile`, отримує рядок підключення до `db` і запускається після готовності бази (`depends_on`).
  * `frontend` — React-додаток на базі `nginx:alpine`, який збирається через `Dockerfile` та віддає готовий білд користувачу.
* **Мережі (`networks`):** спільна мережа (наприклад, `archive-net`), у якій контейнери звертаються один до одного за іменами сервісів (`db`, `backend`), а не через хардкод локальних портів хоста.
* **Томи (`volumes`):** іменований том `pgdata`, підключений до каталогу даних PostgreSQL у контейнері `db`, щоб записи зберігалися навіть після зупинки або перестворення контейнерів (`docker compose down`).

## Запуск

### 1. Мережа та Volumes
```powershell
docker network create archive-net
docker volume create archive-files-vol
docker volume create archive-meta-vol
```

### 2. Збірка та запуск контейнерів
```powershell
docker build -t archive-backend ./backend
docker run -d --name archive-backend `
  --network archive-net `
  -e FILES_DIR=/data/files `
  -e META_DIR=/data/meta `
  -v archive-files-vol:/data/files `
  -v archive-meta-vol:/data/meta `
  archive-backend

docker build -t archive-frontend .
docker run -d --name archive-frontend `
  --network archive-net `
  -p 8080:80 `
  archive-frontend
```
