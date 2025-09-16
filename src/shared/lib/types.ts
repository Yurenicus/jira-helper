export interface IJiraUser {
    accountId: string;
    displayName: string;
    emailAddress?: string;
    active: boolean;
    avatarUrls: { '48x48': string };
}

export interface IJiraProject {
    id: string;
    key: string;
    name: string;
}

export interface IJiraIssue {
    id: string;
    key: string;
    fields: {
        summary: string;
        status: { name: string; statusCategory: { colorName: string } };
        assignee: IJiraUser | null;
        priority: { name: string; id: string };
        duedate?: string;
        created: string;
        updated: string;
    };
}

export interface IJiraSearchResponse {
    issues: IJiraIssue[];
    total: number;
}

export interface IProjectStats {
    totalIssues: number;
    unassignedIssues: number;
    lowPriorityWithDeadline: number;
    activeMembers: number;
}

export interface ITeamMember extends IJiraUser {
    assignedIssues: number;
    activity: number;
}

export type TProblemType = 'unassigned' | 'lowPriorityDeadline';

export interface IProblemIssue extends IJiraIssue {
    problemType: TProblemType;
}
