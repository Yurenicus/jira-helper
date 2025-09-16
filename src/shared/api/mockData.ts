import type { IJiraProject, IJiraUser, IJiraIssue } from '../lib/types';

export const mockProjects: IJiraProject[] = [
    { id: '1', key: 'DEMO', name: 'Демо Проект' },
    { id: '2', key: 'WEB', name: 'Веб Приложение' },
    { id: '3', key: 'API', name: 'Бэкенд API' },
];

export const mockUsers: IJiraUser[] = [
    {
        accountId: 'user1',
        displayName: 'Александр Петров',
        emailAddress: 'aleksandr@company.com',
        active: true,
        avatarUrls: { '48x48': 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aidan' },
    },
    {
        accountId: 'user2',
        displayName: 'Мария Иванова',
        emailAddress: 'maria@company.com',
        active: true,
        avatarUrls: { '48x48': 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordana' },
    },
    {
        accountId: 'user3',
        displayName: 'Дмитрий Сидоров',
        emailAddress: 'dmitriy@company.com',
        active: true,
        avatarUrls: { '48x48': 'https://api.dicebear.com/7.x/avataaars/svg?seed=Uriel' },
    },
    {
        accountId: 'user4',
        displayName: 'Елена Козлова',
        emailAddress: 'elena@company.com',
        active: false,
        avatarUrls: { '48x48': 'https://api.dicebear.com/7.x/avataaars/svg?seed=Avery' },
    },
];

export const mockIssues: IJiraIssue[] = [
    {
        id: '1',
        key: 'DEMO-1',
        fields: {
            summary: 'Исправить адаптивный дизайн страницы входа',
            status: { name: 'В Работе', statusCategory: { colorName: 'blue' } },
            assignee: { ...mockUsers[0] },
            priority: { name: 'Высокий', id: '2' },
            created: '2024-01-15T10:00:00.000Z',
            updated: '2024-01-16T14:30:00.000Z',
        },
    },
    {
        id: '2',
        key: 'DEMO-2',
        fields: {
            summary: 'Реализовать систему аутентификации пользователей',
            status: { name: 'К Выполнению', statusCategory: { colorName: 'gray' } },
            assignee: null,
            priority: { name: 'Высокий', id: '2' },
            created: '2024-01-14T09:00:00.000Z',
            updated: '2024-01-14T09:00:00.000Z',
        },
    },
    {
        id: '3',
        key: 'DEMO-3',
        fields: {
            summary: 'Обновить документацию для API эндпоинтов',
            status: { name: 'Готово', statusCategory: { colorName: 'green' } },
            assignee: { ...mockUsers[1] },
            priority: { name: 'Средний', id: '3' },
            created: '2024-01-13T11:00:00.000Z',
            updated: '2024-01-15T16:00:00.000Z',
        },
    },
    {
        id: '4',
        key: 'DEMO-4',
        fields: {
            summary: 'Оптимизировать запросы к базе данных для лучшей производительности',
            status: { name: 'На Проверке', statusCategory: { colorName: 'yellow' } },
            assignee: { ...mockUsers[2] },
            priority: { name: 'Средний', id: '3' },
            created: '2024-01-12T08:00:00.000Z',
            updated: '2024-01-16T10:00:00.000Z',
        },
    },
    {
        id: '5',
        key: 'DEMO-5',
        fields: {
            summary: 'Добавить юнит-тесты для модуля платежей',
            status: { name: 'К Выполнению', statusCategory: { colorName: 'gray' } },
            assignee: null,
            priority: { name: 'Низкий', id: '4' },
            duedate: '2024-01-20',
            created: '2024-01-11T15:00:00.000Z',
            updated: '2024-01-11T15:00:00.000Z',
        },
    },
    {
        id: '6',
        key: 'DEMO-6',
        fields: {
            summary: 'Настроить CI/CD пайплайн для автоматических развертываний',
            status: { name: 'В Работе', statusCategory: { colorName: 'blue' } },
            assignee: { ...mockUsers[0] },
            priority: { name: 'Высокий', id: '2' },
            created: '2024-01-10T12:00:00.000Z',
            updated: '2024-01-16T09:00:00.000Z',
        },
    },
    {
        id: '7',
        key: 'DEMO-7',
        fields: {
            summary: 'Создать вайрфреймы мобильного приложения',
            status: { name: 'К Выполнению', statusCategory: { colorName: 'gray' } },
            assignee: null,
            priority: { name: 'Низкий', id: '4' },
            duedate: '2024-01-18',
            created: '2024-01-09T14:00:00.000Z',
            updated: '2024-01-09T14:00:00.000Z',
        },
    },
    {
        id: '8',
        key: 'DEMO-8',
        fields: {
            summary: 'Реализовать тёмную тему оформления',
            status: { name: 'Готово', statusCategory: { colorName: 'green' } },
            assignee: { ...mockUsers[1] },
            priority: { name: 'Средний', id: '3' },
            created: '2024-01-08T10:00:00.000Z',
            updated: '2024-01-14T17:00:00.000Z',
        },
    },
    {
        id: '9',
        key: 'DEMO-9',
        fields: {
            summary: 'Исправить мелкие баги в интерфейсе',
            status: { name: 'В Работе', statusCategory: { colorName: 'blue' } },
            assignee: { ...mockUsers[2] },
            priority: { name: 'Низкий', id: '4' },
            duedate: '2024-01-19',
            created: '2024-01-07T13:00:00.000Z',
            updated: '2024-01-16T11:00:00.000Z',
        },
    },
];
