import { create } from 'zustand';
import { jiraService } from '@shared/api/jira';
import { detectProblems } from '@shared/lib/problem-detector';
import { UI_STRINGS } from './constants';
import type { IJiraIssue, IJiraProject, ITeamMember, IProjectStats, IProblemIssue } from './types';

interface AppState {
    // Данные
    projects: IJiraProject[];
    selectedProject: IJiraProject | null;
    issues: IJiraIssue[];
    problemIssues: IProblemIssue[];
    teamMembers: ITeamMember[];
    projectStats: IProjectStats | null;

    // Состояния загрузки
    loading: {
        projects: boolean;
        issues: boolean;
        team: boolean;
    };

    error: string | null;

    // Действия
    loadProjects: () => Promise<void>;
    loadTeamStats: () => Promise<void>;
    selectProject: (project: IJiraProject) => Promise<void>;
    updateIssueOptimistic: (issueKey: string, updates: Partial<IJiraIssue['fields']>) => void;
    setError: (error: string | null) => void;
}

export const useStore = create<AppState>((set, get) => ({
    // Начальное состояние
    projects: [],
    selectedProject: null,
    issues: [],
    problemIssues: [],
    teamMembers: [],
    projectStats: null,
    loading: {
        projects: false,
        issues: false,
        team: false,
    },
    error: null,

    // Загрузка проектов и команды
    loadProjects: async () => {
        set({ loading: { projects: true, issues: false, team: true }, error: null });

        try {
            // Загружаем проекты
            const projects = await jiraService.getProjects();

            // Загружаем участников команды (независимо от проекта)
            const members = await jiraService.getProjectMembers();
            
            const teamMembers = members.map((member) => ({
                ...member,
                assignedIssues: 0, // Обновится при выборе проекта
                activity: Math.floor((member.accountId.charCodeAt(0) * 37) % 100),
            }));

            set({
                projects,
                teamMembers,
                loading: { projects: false, issues: false, team: false },
            });
        } catch (error) {
            console.error('Failed to load data:', error);
            set({
                error: UI_STRINGS.failedToLoadData,
                loading: { projects: false, issues: false, team: false },
            });
        }
    },

    // Загрузка общей статистики команды
    loadTeamStats: async () => {
        const { projects, teamMembers } = get();
        if (!projects.length) return;

        set({ loading: { projects: false, issues: false, team: true }, error: null });

        try {
            // Загружаем задачи со всех проектов без сохранения в сторе
            const allProjectIssues = await Promise.all(
                projects.map(project => jiraService.getProjectIssues(project.key))
            );
            const allIssues = allProjectIssues.flatMap(response => response.issues);
            
            // Обновляем только счетчики задач
            const updatedTeamMembers = teamMembers.map((member) => {
                const memberIssues = allIssues.filter(
                    issue => issue.fields.assignee?.accountId === member.accountId
                );
                return {
                    ...member,
                    assignedIssues: memberIssues.length,
                    activity: Math.min(100, Math.max(0, memberIssues.length * 10)),
                };
            });

            set({
                teamMembers: updatedTeamMembers,
                loading: { projects: false, issues: false, team: false },
            });
        } catch (error) {
            console.error('Failed to load team stats:', error);
            set({
                error: UI_STRINGS.failedToLoadData,
                loading: { projects: false, issues: false, team: false },
            });
        }
    },

    // Выбор проекта и загрузка его данных
    selectProject: async (project: IJiraProject) => {
        set({
            selectedProject: project,
            loading: { projects: false, issues: true, team: true },
            error: null,
        });

        try {
            // Загружаем задачи
            const issuesResponse = await jiraService.getProjectIssues(project.key);
            const issues = issuesResponse.issues;
            const problemIssues = detectProblems(issues);

            // Кэшируем отфильтрованные результаты для производительности
            const unassignedIssues = issues.filter((issue) => !issue.fields.assignee);
            const lowPriorityDeadlineIssues = problemIssues.filter(
                (issue) => issue.problemType === 'lowPriorityDeadline'
            );

            // Обновляем участников команды с количеством назначенных задач
            const currentTeamMembers = get().teamMembers;
            const updatedTeamMembers: ITeamMember[] = currentTeamMembers.map(
                (member: ITeamMember) => ({
                    ...member,
                    assignedIssues: issues.filter(
                        (issue) => issue.fields.assignee?.accountId === member.accountId
                    ).length,
                })
            );

            const activeMembers = updatedTeamMembers.filter((member) => member.active);

            // Вычисляем статистику используя кэшированные результаты
            const projectStats: IProjectStats = {
                totalIssues: issues.length,
                unassignedIssues: unassignedIssues.length,
                lowPriorityWithDeadline: lowPriorityDeadlineIssues.length,
                activeMembers: activeMembers.length,
            };

            set({
                issues,
                problemIssues,
                teamMembers: updatedTeamMembers,
                projectStats,
                loading: { projects: false, issues: false, team: false },
            });
        } catch (error) {
            console.error('Failed to load project data:', error);
            set({
                error: UI_STRINGS.failedToLoadProject,
                loading: { projects: false, issues: false, team: false },
            });
        }
    },

    // Оптимистичное обновление задачи
    updateIssueOptimistic: (issueKey: string, updates: Partial<IJiraIssue['fields']>) => {
        set((state) => {
            const updatedIssues = state.issues.map((issue) =>
                issue.key === issueKey
                    ? { ...issue, fields: { ...issue.fields, ...updates } }
                    : issue
            );
            
            // Пересчитываем assignedIssues для участников команды
            const updatedTeamMembers = state.teamMembers.map((member) => ({
                ...member,
                assignedIssues: updatedIssues.filter(
                    (issue) => issue.fields.assignee?.accountId === member.accountId
                ).length,
            }));
            
            const updatedProblemIssues = detectProblems(updatedIssues);
            
            // Пересчитываем статистику проекта
            const updatedProjectStats = state.projectStats ? {
                ...state.projectStats,
                unassignedIssues: updatedIssues.filter((issue) => !issue.fields.assignee).length,
                lowPriorityWithDeadline: updatedProblemIssues.filter(
                    (issue) => issue.problemType === 'lowPriorityDeadline'
                ).length,
            } : null;
            
            return {
                issues: updatedIssues,
                problemIssues: updatedProblemIssues,
                teamMembers: updatedTeamMembers,
                projectStats: updatedProjectStats,
            };
        });
    },

    // Установка ошибки
    setError: (error: string | null) => {
        set({ error });
    },
}));
