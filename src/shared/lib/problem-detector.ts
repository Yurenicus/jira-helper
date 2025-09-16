import { isAfter, parseISO, addDays } from 'date-fns';
import { LOW_PRIORITY_IDENTIFIERS } from './constants';
import type { IJiraIssue, IProblemIssue, TProblemType } from './types';

export const detectProblems = (issues: IJiraIssue[], currentDate = new Date()): IProblemIssue[] => {
    return issues
        .map((issue) => {
            if (!issue.fields.assignee) {
                return { ...issue, problemType: 'unassigned' as TProblemType };
            }
            if (issue.fields.duedate && isLowPriorityWithCloseDeadline(issue, currentDate)) {
                return { ...issue, problemType: 'lowPriorityDeadline' as TProblemType };
            }
            return null;
        })
        .filter(Boolean) as IProblemIssue[];
};

const isLowPriorityWithCloseDeadline = (issue: IJiraIssue, currentDate: Date): boolean => {
    const { priority, duedate } = issue.fields;
    if (!priority?.name || !duedate) return false;

    const isLowPriority = LOW_PRIORITY_IDENTIFIERS.some((identifier) =>
        priority.name.toLowerCase().includes(identifier)
    );
    if (!isLowPriority) return false;

    try {
        const deadline = parseISO(duedate);
        const sevenDaysFromNow = addDays(currentDate, 7);
        return isAfter(sevenDaysFromNow, deadline);
    } catch {
        return false;
    }
};

export const getProblemIcon = (problemType: TProblemType): string =>
    ({
        unassigned: '🔴',
        lowPriorityDeadline: '🟡',
    })[problemType] || '❓';
