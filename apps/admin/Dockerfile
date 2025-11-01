# Этап сборки
FROM node:22-alpine AS builder

# Установка pnpm
RUN npm install -g pnpm

# Установка рабочей директории
WORKDIR /app

# Копирование файлов зависимостей
COPY package.json pnpm-lock.yaml ./

# Установка зависимостей
RUN pnpm install --frozen-lockfile

# Копирование исходного кода
COPY . .

# Сборка приложения
RUN pnpm run build

# Этап продакшена
FROM nginx:alpine

# Копирование собранного приложения в nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Копирование конфигурации nginx для SPA
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Открытие порта 80
EXPOSE 80

# Запуск nginx
CMD ["nginx", "-g", "daemon off;"]
