# Этап сборки
FROM oven/bun:1 AS builder

WORKDIR /app

# Копируем файлы пакетов
COPY package.json ./

# Устанавливаем зависимости
RUN bun install

# Копируем исходный код
COPY . .

# Собираем приложение
RUN bun run build

# Продакшн этап
FROM nginx:alpine

# Копируем собранные файлы из этапа сборки
COPY --from=builder /app/dist /usr/share/nginx/html

# Копируем конфигурацию nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Открываем порт 80
EXPOSE 80

# Запускаем nginx
CMD ["nginx", "-g", "daemon off;"]