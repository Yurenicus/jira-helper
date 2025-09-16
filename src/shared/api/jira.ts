import axios from 'axios';
import type { IJiraProject, IJiraUser, IJiraSearchResponse } from '../lib/types';
import { mockJiraService } from './mockService';

const API_BASE = import.meta.env.VITE_JIRA_BASE_URL || '';
const API_TOKEN = import.meta.env.VITE_JIRA_API_TOKEN || '';
const EMAIL = import.meta.env.VITE_JIRA_EMAIL || '';
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true' || !API_BASE;

const sanitizeKey = (key: string): string => key.replace(/[^A-Za-z0-9_-]/g, '');

const jiraApi = axios.create({
    baseURL: `${API_BASE}/rest/api/3`,
    auth: { username: EMAIL, password: API_TOKEN },
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
});

const realJiraService = {
    async getProjects(): Promise<IJiraProject[]> {
        try {
            const response = await jiraApi.get('/project');
            return response.data;
        } catch (error) {
            throw new Error(`Failed to fetch projects: ${(error as Error)?.message || 'Unknown error'}`);
        }
    },

    async getProjectIssues(projectKey: string): Promise<IJiraSearchResponse> {
        const sanitizedProjectKey = sanitizeKey(projectKey);
        try {
            const response = await jiraApi.get('/search', {
                params: {
                    jql: `project = ${sanitizedProjectKey} ORDER BY created DESC`,
                    fields: 'summary,status,assignee,priority,duedate,created,updated',
                    maxResults: 100,
                },
            });
            return response.data;
        } catch (error) {
            throw new Error(`Failed to fetch issues for project ${sanitizedProjectKey}: ${(error as Error)?.message || 'Unknown error'}`);
        }
    },

    async getProjectMembers(): Promise<IJiraUser[]> {
        try {
            const response = await jiraApi.get(`/user/search`, {
                params: { maxResults: 50 },
            });
            return response.data;
        } catch (error) {
            throw new Error(`Failed to fetch team members: ${(error as Error)?.message || 'Unknown error'}`);
        }
    },

    async updateIssueAssignee(issueKey: string, accountId: string): Promise<void> {
        if (!accountId || typeof accountId !== 'string' || accountId.trim() === '') {
            throw new Error('Invalid accountId: must be a non-empty string');
        }
        const sanitizedIssueKey = sanitizeKey(issueKey);
        try {
            await jiraApi.put(`/issue/${sanitizedIssueKey}/assignee`, { accountId: accountId.trim() });
        } catch (error) {
            throw new Error(
                `Failed to assign issue ${sanitizedIssueKey}: ${(error as Error)?.message || 'Unknown error'}`
            );
        }
    },

    async updateIssuePriority(issueKey: string, priorityId: string): Promise<void> {
        if (!priorityId || typeof priorityId !== 'string' || priorityId.trim() === '') {
            throw new Error('Invalid priorityId: must be a non-empty string');
        }
        const sanitizedIssueKey = sanitizeKey(issueKey);
        try {
            await jiraApi.put(`/issue/${sanitizedIssueKey}`, {
                fields: { priority: { id: priorityId.trim() } },
            });
        } catch (error) {
            throw new Error(
                `Failed to update priority for issue ${sanitizedIssueKey}: ${(error as Error)?.message || 'Unknown error'}`
            );
        }
    },

    async bulkAssignIssues(
        assignments: { issueKey: string; accountId: string }[]
    ): Promise<void> {
        const results = await Promise.allSettled(
            assignments.map(({ issueKey, accountId }) =>
                this.updateIssueAssignee(issueKey, accountId)
            )
        );
        const failedResults = results.filter((r) => r.status === 'rejected') as PromiseRejectedResult[];
        if (failedResults.length > 0) {
            const errorDetails = failedResults.map((result) =>
                `${assignments[results.indexOf(result)].issueKey}: ${result.reason}`
            ).join(', ');
            throw new Error(`Failed to assign ${failedResults.length} out of ${assignments.length} issues. Details: ${errorDetails}`);
        }
    },
};

export const jiraService = USE_MOCK ? mockJiraService : realJiraService;
