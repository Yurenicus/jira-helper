import { useCallback, useMemo } from 'react';
import { useStore } from '@shared/lib/store';
import { jiraService } from '@shared/api/jira';
import { PRIORITY_MAP, UI_STRINGS } from '@shared/lib/constants';
import type { IJiraIssue, IJiraUser } from '@shared/lib/types';

export const useIssueActions = () => {
    const {
        teamMembers,
        issues,
        updateIssueOptimistic,
        setError,
    } = useStore();

    const issuesMap = useMemo(() => new Map(issues?.map((i) => [i.key, i]) || []), [issues]);



    const assignIssue = useCallback(
        async (issueKey: string, accountId: string) => {
            const assignee = teamMembers.find((member) => member.accountId === accountId);
            if (!assignee) {
                setError(UI_STRINGS.assigneeNotFound);
                return;
            }

            updateIssueOptimistic(issueKey, { assignee });

            try {
                await jiraService.updateIssueAssignee(issueKey, accountId);
            } catch {
                updateIssueOptimistic(issueKey, { assignee: null });
                setError(UI_STRINGS.failedToAssign);
            }
        },
        [teamMembers, updateIssueOptimistic, setError]
    );

    const updatePriority = useCallback(
        async (issueKey: string, priorityId: string) => {
            const originalPriority = issuesMap.get(issueKey)?.fields.priority;
            try {
                const priorityName =
                    PRIORITY_MAP[priorityId as keyof typeof PRIORITY_MAP] || 'Medium';
                updateIssueOptimistic(issueKey, {
                    priority: { id: priorityId, name: priorityName },
                });
                await jiraService.updateIssuePriority(issueKey, priorityId);
            } catch {
                if (originalPriority) {
                    updateIssueOptimistic(issueKey, { priority: originalPriority });
                }
                setError(UI_STRINGS.failedToUpdatePriority);
            }
        },
        [issuesMap, updateIssueOptimistic, setError]
    );

    const autoAssignUnassigned = useCallback(
        async (issues: IJiraIssue[], availableMembers: IJiraUser[]) => {
            try {
                const unassignedIssues = issues.filter((issue) => !issue.fields.assignee);
                const activeMembers = availableMembers.filter((member) => member.active);

                if (!activeMembers.length) {
                    setError(UI_STRINGS.noActiveMembers);
                    return;
                }

                const assignments = unassignedIssues.map((issue, index) => ({
                    issueKey: issue.key,
                    accountId: activeMembers[index % activeMembers.length].accountId,
                }));



                const memberMap = new Map(activeMembers.map((m) => [m.accountId, m]));
                assignments.forEach(({ issueKey, accountId }) => {
                    const assignee = memberMap.get(accountId);
                    if (assignee) updateIssueOptimistic(issueKey, { assignee });
                });

                await jiraService.bulkAssignIssues(assignments);
            } catch {
                // Rollback only the issues that were optimistically updated
                const unassignedIssues = issues.filter((issue) => !issue.fields.assignee);
                const rollbackKeys = unassignedIssues.map((issue) => issue.key);
                rollbackKeys.forEach((issueKey) => {
                    updateIssueOptimistic(issueKey, { assignee: null });
                });
                setError(UI_STRINGS.failedToAutoAssign);
            }
        },
        [updateIssueOptimistic, setError]
    );

    return { assignIssue, updatePriority, autoAssignUnassigned };
};
