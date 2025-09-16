import type { IJiraProject, IJiraUser, IJiraSearchResponse } from '../lib/types';
import { mockProjects, mockUsers, mockIssues } from './mockData';

// Имитация задержки API
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Утилита для извлечения ключа проекта из ключа задачи
const getProjectKeyFromIssue = (issueKey: string): string => issueKey.split('-')[0];

// Изменяемая копия задач для обновлений по проектам
const projectIssues = new Map<string, typeof mockIssues>();

// Инициализация тестовыми данными для каждого проекта
const initializeProjectData = (projectKey: string) => {
    if (!projectIssues.has(projectKey)) {
        // Создаем полностью независимую копию задач для каждого проекта
        const projectSpecificIssues = structuredClone(mockIssues);
        projectIssues.set(projectKey, projectSpecificIssues);
    }
    const issues = projectIssues.get(projectKey);
    if (!issues) {
        throw new Error(`Project ${projectKey} not found`);
    }
    return issues;
};

export const mockJiraService = {
    async getProjects(): Promise<IJiraProject[]> {
        await delay(800);
        return mockProjects;
    },

    async getProjectIssues(projectKey: string): Promise<IJiraSearchResponse> {
        await delay(1200);
        // Инициализируем данные для всех проектов при первом обращении
        if (projectIssues.size === 0) {
            mockProjects.forEach(project => {
                initializeProjectData(project.key);
            });
        }
        const issues = initializeProjectData(projectKey);
        return { issues, total: issues.length };
    },

    async getProjectMembers(): Promise<IJiraUser[]> {
        await delay(600);
        return mockUsers;
    },

    async updateIssueAssignee(issueKey: string, accountId: string): Promise<void> {
        await delay(400);
        const user = mockUsers.find((u) => u.accountId === accountId);

        if (!user) {
            throw new Error(`User with accountId ${accountId} not found`);
        }

        // Находим проект по ключу задачи
        const projectKey = getProjectKeyFromIssue(issueKey);
        const issues = projectIssues.get(projectKey);
        
        if (!issues) {
            throw new Error(`Project ${projectKey} not found`);
        }
        
        const issue = issues.find((i) => i.key === issueKey);
        if (!issue) {
            throw new Error(`Issue ${issueKey} not found`);
        }
        
        // Обновляем только в текущем проекте
        issue.fields.assignee = { ...user };
    },

    async updateIssuePriority(issueKey: string, priorityId: string): Promise<void> {
        await delay(400);

        const PRIORITY_MAP = { '2': 'Высокий', '3': 'Средний' };
        const priorityName = PRIORITY_MAP[priorityId as keyof typeof PRIORITY_MAP] || 'Low';

        // Находим проект по ключу задачи
        const projectKey = getProjectKeyFromIssue(issueKey);
        const issues = projectIssues.get(projectKey);
        
        if (!issues) {
            throw new Error(`Project ${projectKey} not found`);
        }
        
        const issue = issues.find((i) => i.key === issueKey);
        if (!issue) {
            throw new Error(`Issue ${issueKey} not found`);
        }
        
        // Обновляем только в текущем проекте
        issue.fields.priority = { name: priorityName, id: priorityId };
    },

    async bulkAssignIssues(
        assignments: { issueKey: string; accountId: string }[]
    ): Promise<void> {
        await delay(800);
        const userMap = new Map(mockUsers.map((u) => [u.accountId, u]));

        // Обрабатываем каждое назначение отдельно для сохранения изоляции проектов
        assignments.forEach(({ issueKey, accountId }) => {
            const user = userMap.get(accountId);
            if (!user) return;

            // Обновляем задачу только в соответствующем проекте
            const projectKey = getProjectKeyFromIssue(issueKey);
            const issues = projectIssues.get(projectKey);
            if (issues) {
                const issue = issues.find((i) => i.key === issueKey);
                if (issue) {
                    issue.fields.assignee = { ...user };
                }
            }
        });
    },
};
