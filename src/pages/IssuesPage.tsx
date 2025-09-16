import { useEffect } from 'react';
import { ControlPanel } from '@widgets/control-panel/ui/ControlPanel';
import { SimpleTable } from '@widgets/issues-table/ui/SimpleTable';
import { useStore } from '@shared/lib/store';
import { useIssueActions } from '@features/issue-management/model/useIssueActions';
import { Box, Alert, Typography } from '@mui/material';
import type { IJiraProject } from '@shared/lib/types';

export const IssuesPage = () => {
    const {
        projects,
        selectedProject,
        issues,
        problemIssues,
        teamMembers,
        projectStats,
        loading,
        error,
        loadProjects,
        selectProject,
    } = useStore();

    const { assignIssue, updatePriority, autoAssignUnassigned } = useIssueActions();

    // Загружаем проекты при монтировании
    useEffect(() => {
        loadProjects();
    }, [loadProjects]);

    // Обработка выбора проекта
    const handleProjectChange = (project: IJiraProject) => {
        selectProject(project);
    };

    // Обработка автоназначения
    const handleAutoAssign = () => {
        autoAssignUnassigned(issues, teamMembers);
    };

    return (
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {error && <Alert severity="error">{error}</Alert>}

            <ControlPanel
                projects={projects}
                selectedProject={selectedProject}
                projectStats={projectStats}
                loading={loading.projects || loading.issues}
                onProjectChange={handleProjectChange}
                onAutoAssign={handleAutoAssign}
            />

            {selectedProject ? (
                <SimpleTable
                    issues={issues}
                    problemIssues={problemIssues}
                    loading={loading.issues}
                    onAssignIssue={assignIssue}
                    onUpdatePriority={updatePriority}
                />
            ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                        Выберите проект для просмотра задач
                    </Typography>
                </Box>
            )}
        </Box>
    );
};
