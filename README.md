# PROJECT ARCHIVE

Вебзастосунок архіву проєктів і файлів команди на **React + TypeScript + Vite** (з `react-router-dom`) та серверною частиною на **Node.js** у **Docker** із двома ізольованими Docker Volumes.

## Архітектура та сховища
- **Frontend (`archive-frontend`)** - React + TypeScript + Vite, роздається через Nginx (порт `8080` на хості).
- **Backend (`archive-backend`)** - сервіс на Node.js (`backend/server.js`, порт `3000` у мережі `archive-net`).
- **Volume `archive-files-vol` (`/data/files`)** - файли проєктів та архіву.
- **Volume `archive-meta-vol` (`/data/meta`)** - метадані та стан застосунку (`archive-meta.json`).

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
