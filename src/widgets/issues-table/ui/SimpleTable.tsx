import { useState, useMemo } from 'react';
import type { IJiraIssue, IProblemIssue } from '@shared/lib/types';
import { HIGH_PRIORITY_ID, MEDIUM_PRIORITY_ID } from '@shared/lib/constants';
import { getProblemIcon } from '@shared/lib/problem-detector';
import { AssigneeModal } from '@features/issue-management/ui/AssigneeModal';
import { PriorityModal } from '@features/issue-management/ui/PriorityModal';
import { DataGrid, type GridColDef, type GridRenderCellParams } from '@mui/x-data-grid';
import {
    Card,
    CardContent,
    Typography,
    Chip,
    Avatar,
    Button,
    Box,
    CircularProgress,
} from '@mui/material';
import { Build } from '@mui/icons-material';

interface ISimpleTableProps {
    issues: IJiraIssue[];
    problemIssues: IProblemIssue[];
    loading: boolean;
    onAssignIssue: (issueKey: string, accountId: string) => void;
    onUpdatePriority: (issueKey: string, priorityId: string) => void;
}

export const SimpleTable = ({
    issues,
    problemIssues,
    loading,
    onAssignIssue,
    onUpdatePriority,
}: ISimpleTableProps) => {
    const [assigneeModal, setAssigneeModal] = useState({ open: false, issueKey: '' });
    const [priorityModal, setPriorityModal] = useState({ open: false, issueKey: '' });
    const [processingError, setProcessingError] = useState<string | null>(null);

    const problemMap = useMemo(
        () => new Map(problemIssues.map((p) => [p.key, p])),
        [problemIssues]
    );

    const rows = useMemo(() => {
        if (!issues) return [];
        try {
            return issues.map((issue, index) => ({
                id: issue.key || `issue-${index}`,
                key: issue.key || 'Unknown',
                summary: issue.fields?.summary || 'No summary',
                status: issue.fields?.status?.name || 'Unknown',
                statusColor:
                    issue.fields?.status?.statusCategory?.colorName === 'green'
                        ? 'success'
                        : 'default',
                assignee: issue.fields?.assignee?.displayName || null,
                avatarUrl: issue.fields?.assignee?.avatarUrls?.['48x48'],
                priority: issue.fields?.priority?.name || 'Unknown',
                priorityColor:
                    issue.fields?.priority?.id === HIGH_PRIORITY_ID
                        ? 'error'
                        : issue.fields?.priority?.id === MEDIUM_PRIORITY_ID
                          ? 'warning'
                          : 'default',
            }));
        } catch (error) {
            console.error('Error processing issues:', error);
            setProcessingError('Ошибка обработки данных задач');
            return [];
        }
    }, [issues]);

    const columns = useMemo(
        (): GridColDef[] => [
            {
                field: 'key',
                headerName: 'Key',
                width: 150,
                renderCell: (params: GridRenderCellParams) => {
                    const problem = problemMap.get(params.value);
                    return (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <span>{problem ? getProblemIcon(problem.problemType) : '🟢'}</span>
                            <Box>
                                <Typography variant="body2" fontWeight="bold" color="primary">
                                    {params.value || 'N/A'}
                                </Typography>
                                {problem ? (
                                    <Typography variant="caption" color="error">
                                        Требует внимания
                                    </Typography>
                                ) : (
                                    <Typography variant="caption" color="success.main">
                                        Все в порядке
                                    </Typography>
                                )}
                            </Box>
                        </Box>
                    );
                },
            },
            {
                field: 'summary',
                headerName: 'Summary',
                flex: 1,
                minWidth: 200,
            },
            {
                field: 'status',
                headerName: 'Status',
                width: 120,
                renderCell: (params: GridRenderCellParams) => (
                    <Chip
                        label={params.value || 'Unknown'}
                        color={params.row.statusColor || 'default'}
                        size="small"
                    />
                ),
            },
            {
                field: 'assignee',
                headerName: 'Assignee',
                width: 180,
                renderCell: (params: GridRenderCellParams) => {
                    if (!params.value) {
                        return <Chip label="Не назначено" color="error" size="small" />;
                    }
                    return (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Avatar src={params.row.avatarUrl} sx={{ width: 24, height: 24 }}>
                                {params.value?.charAt(0) || '?'}
                            </Avatar>
                            <Typography variant="body2">{params.value}</Typography>
                        </Box>
                    );
                },
            },
            {
                field: 'priority',
                headerName: 'Priority',
                width: 120,
                renderCell: (params: GridRenderCellParams) => (
                    <Chip label={params.value} color={params.row.priorityColor} size="small" />
                ),
            },
            {
                field: 'actions',
                headerName: 'Actions',
                width: 120,
                renderCell: (params: GridRenderCellParams) => {
                    const problem = problemMap.get(params.row.key);
                    if (!problem) return null;

                    return (
                        <Button
                            size="small"
                            variant="contained"
                            color={problem.problemType === 'unassigned' ? 'error' : 'warning'}
                            startIcon={<Build />}
                            onClick={() => {
                                if (problem.problemType === 'unassigned') {
                                    setAssigneeModal({ open: true, issueKey: params.row.key });
                                } else {
                                    setPriorityModal({ open: true, issueKey: params.row.key });
                                }
                            }}
                        >
                            Fix
                        </Button>
                    );
                },
            },
        ],
        [problemMap]
    );

    if (loading) {
        return (
            <Card>
                <CardContent sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                    <CircularProgress />
                </CardContent>
            </Card>
        );
    }

    if (!issues || issues.length === 0) {
        return (
            <Card>
                <CardContent sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                        Нет задач для отображения
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardContent>
                <Typography variant="h6" gutterBottom>
                    Задачи Проекта
                </Typography>
                {processingError && (
                    <Typography variant="body2" color="error" gutterBottom>
                        {processingError}
                    </Typography>
                )}
                <Typography variant="body2" color="text.secondary" gutterBottom>
                    Найдено {issues.length} задач
                </Typography>

                <DataGrid
                    rows={rows}
                    columns={columns}
                    initialState={{
                        pagination: {
                            paginationModel: { page: 0, pageSize: 10 },
                        },
                    }}
                    pageSizeOptions={[5, 10, 25]}
                    disableRowSelectionOnClick
                    sx={{ mt: 2, height: 600 }}
                />
            </CardContent>

            <AssigneeModal
                open={assigneeModal.open}
                issueKey={assigneeModal.issueKey}
                onClose={() => setAssigneeModal({ open: false, issueKey: '' })}
                onAssign={onAssignIssue}
            />

            <PriorityModal
                open={priorityModal.open}
                issueKey={priorityModal.issueKey}
                onClose={() => setPriorityModal({ open: false, issueKey: '' })}
                onUpdatePriority={onUpdatePriority}
            />
        </Card>
    );
};