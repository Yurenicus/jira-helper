# 🎯 Jira Helper - Полное руководство

## 📋 Описание проекта

**Jira Helper** - React-приложение для управления задачами Jira с автоматическим назначением исполнителей и анализом проблем.

### ✨ Основные возможности:
- 📊 **Просмотр задач** по проектам
- 👥 **Управление командой** и назначениями
- 🚀 **Автоназначение** неназначенных задач
- ⚠️ **Детекция проблем** (низкий приоритет + дедлайн)
- 📈 **Статистика** проектов и команды

---

## 🏗️ Архитектура

### 📁 Структура проекта:
```
src/
├── app/                    # Главное приложение
├── pages/                  # Страницы (Issues, Team)
├── widgets/                # Виджеты (таблицы, панели)
├── features/               # Фичи (управление задачами)
└── shared/                 # Общие компоненты
    ├── api/               # API слой
    ├── lib/               # Утилиты и типы
    └── ui/                # UI компоненты
```

### 🔧 Технологический стек:
- **Frontend**: React 19, TypeScript, Material-UI
- **State**: Zustand
- **Build**: Vite, Bun
- **Deploy**: Docker, Nginx
- **Linting**: ESLint, TypeScript

---

## 🚀 Быстрый старт

### 📦 Установка:
```bash
# Клонирование
git clone <repo-url>
cd jira-helper

# Установка зависимостей
npm install
# или
bun install
```

### ⚙️ Конфигурация:

Создайте `.env` файл:
```env
# Режим работы
VITE_USE_MOCK=true          # true = тестовые данные, false = реальный Jira

# Настройки Jira (для продакшена)
VITE_JIRA_BASE_URL=https://your-domain.atlassian.net
VITE_JIRA_EMAIL=your-email@company.com
VITE_JIRA_API_TOKEN=your-api-token
```

### 🎮 Запуск:

#### 1. **Режим разработки (Mock)**:
```bash
npm run dev
# Приложение: http://localhost:5173
```

#### 2. **Продакшн сборка**:
```bash
npm run build
npm run preview
# Приложение: http://localhost:4173
```

#### 3. **Docker**:
```bash
# Продакшн
docker-compose up --build
# Приложение: http://localhost:3000

# Разработка
docker-compose --profile dev up --build
# Приложение: http://localhost:5173
```

---

## 📊 Функциональность

### 🎯 Страница задач (Issues):
- **Выбор проекта** из списка
- **Таблица задач** с фильтрацией проблем
- **Автоназначение** всех неназначенных задач
- **Ручное назначение** через модальные окна
- **Изменение приоритета** задач

### 👥 Страница команды (Team):
- **Список участников** с активностью
- **Статистика назначений** по каждому
- **Индикаторы активности** (цветовые)

### 🔍 Детекция проблем:
- **Неназначенные задачи** (🔴)
- **Низкий приоритет + близкий дедлайн** (🟡)

---

## 🛠️ API и данные

### 📡 Режимы работы:

#### **Mock режим** (`VITE_USE_MOCK=true`):
- Использует тестовые данные из `mockData.ts`
- Имитирует задержки API
- Изолированные данные по проектам

#### **Продакшн режим** (`VITE_USE_MOCK=false`):
- Подключение к реальному Jira API
- Требует настройки токенов
- Полная функциональность

### 🔌 API методы:
```typescript
// Проекты
getProjects(): Promise<IJiraProject[]>

// Задачи проекта
getProjectIssues(projectKey: string): Promise<IJiraSearchResponse>

// Участники команды
getProjectMembers(): Promise<IJiraUser[]>

// Назначение задачи
updateIssueAssignee(issueKey: string, accountId: string): Promise<void>

// Изменение приоритета
updateIssuePriority(issueKey: string, priorityId: string): Promise<void>

// Массовое назначение
bulkAssignIssues(assignments: Assignment[]): Promise<void>
```

---

## 🎨 UI компоненты

### 📋 Основные виджеты:

#### **ControlPanel**:
- Выбор проекта
- Кнопка автоназначения
- Статистика проекта

#### **SimpleTable**:
- Таблица задач с DataGrid
- Индикаторы проблем
- Кнопки быстрых действий

#### **TeamOverview**:
- Карточки участников
- Прогресс-бары активности
- Статистика назначений

### 🎭 Модальные окна:
- **AssigneeModal** - назначение исполнителя
- **PriorityModal** - изменение приоритета

---

## 🔧 Разработка

### 📝 Скрипты:
```bash
npm run dev          # Разработка
npm run build        # Сборка
npm run preview      # Превью сборки
npm run lint         # Линтинг
npm run docker:build # Docker сборка
npm run docker:run   # Docker запуск
```

### 🧪 Тестирование:
```bash
# Линтинг
npm run lint

# Сборка
npm run build

# Docker тесты
docker build -t jira-helper .
docker run -p 3000:80 jira-helper
```

### 📏 Стандарты кода:
- **TypeScript** строгий режим
- **ESLint** конфигурация
- **Префиксы типов**: `I` для интерфейсов, `T` для типов
- **Комментарии** в коде
- **Feature-Sliced Design** архитектура

---

## 🐳 Docker

### 📦 Dockerfile:
- **Этап сборки**: Bun + TypeScript
- **Продакшн этап**: Nginx + статика
- **Размер образа**: ~50MB

### 🔧 docker-compose.yml:
```yaml
# Продакшн
docker-compose up

# Разработка
docker-compose --profile dev up
```

---

## 🔒 Безопасность

### 🛡️ Меры защиты:
- **Санитизация** входных данных
- **Валидация** параметров API
- **Изоляция** данных по проектам
- **Безопасные** переменные окружения

### 🔑 Токены:
```env
# Никогда не коммитьте реальные токены!
VITE_JIRA_API_TOKEN=your-secure-token
```

---

## 📈 Производительность

### ⚡ Оптимизации:
- **useMemo** для тяжелых вычислений
- **useCallback** для стабильных функций
- **Gzip сжатие** в продакшене

### 📊 Метрики:
- **Bundle size**: ~860KB (268KB gzipped)
- **Build time**: ~27 секунд
- **Docker build**: ~2 минуты

---

## 🚨 Troubleshooting

### ❌ Частые проблемы:

#### **Ошибка сборки**:
```bash
# Очистка кэша
rm -rf node_modules dist
npm install
npm run build
```

#### **Docker проблемы**:
```bash
# Пересборка образа
docker-compose down
docker-compose up --build
```

#### **API ошибки**:
- Проверьте `.env` файл
- Убедитесь в корректности токенов
- Переключитесь на Mock режим для тестов

---

## 📚 Дополнительные ресурсы

### 🔗 Полезные ссылки:
- [Jira REST API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/)
- [Material-UI Docs](https://mui.com/)
- [Zustand Guide](https://github.com/pmndrs/zustand)
- [Vite Documentation](https://vitejs.dev/)
