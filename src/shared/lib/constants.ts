// Константы приоритетов
export const PRIORITY_MAP = {
    '1': 'Критический',
    '2': 'Высокий',
    '3': 'Средний',
    '4': 'Низкий',
    '5': 'Незначительный',
} as const;

export const HIGH_PRIORITY_ID = '2';
export const MEDIUM_PRIORITY_ID = '3';

// Пороги активности
export const HIGH_ACTIVITY_THRESHOLD = 70;
export const MEDIUM_ACTIVITY_THRESHOLD = 40;

// Тексты интерфейса
export const UI_STRINGS = {
    // Общие
    loading: 'Загрузка...',
    error: 'Ошибка',
    cancel: 'Отмена',
    confirm: 'Подтвердить',

    // Задачи
    noIssues: 'Нет задач для отображения',
    issuesTitle: 'Задачи Проекта',
    selectProject: 'Выберите проект для просмотра задач',
    requiresAttention: 'Требует внимания',
    allGood: 'Все в порядке',
    unassigned: 'Не назначено',

    // Действия
    fix: 'Fix',
    autoAssign: 'Авто-назначение',
    assignIssue: 'Назначить задачу',
    updatePriority: 'Изменить приоритет',

    // Команда
    totalMembers: 'Всего Участников',
    activeMembers: 'Активные',
    assignedTasks: 'Назначено Задач',
    teamMembers: 'Участники Команды',
    active: 'Активный',
    inactive: 'Неактивный',
    activity: 'Активность',

    // Статистика
    total: 'Всего',
    statistics: 'Статистика',

    // Ошибки
    assigneeNotFound: 'Assignee not found',
    failedToAssign: 'Failed to assign issue',
    failedToUpdatePriority: 'Failed to update priority',
    failedToAutoAssign: 'Failed to auto-assign issues',
    failedToReload: 'Failed to reload issues',
    noActiveMembers: 'No active team members available',
    failedToLoadData: 'Не удалось загрузить данные',
    failedToLoadProject: 'Не удалось загрузить данные проекта',
} as const;

// Идентификаторы низкого приоритета
export const LOW_PRIORITY_IDENTIFIERS = ['низкий', 'low'];


