import { useState, useMemo } from 'react';
import type { IJiraProject, IProjectStats } from '@shared/lib/types';
import {
    Box,
    Card,
    CardContent,
    Typography,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Chip,
    Stack,
} from '@mui/material';
import { TrendingUp, Warning, PriorityHigh, Group as GroupIcon } from '@mui/icons-material';

const StatisticsGrid = ({ stats }: { stats: IProjectStats }) => (
    <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap' }}>
        <Card sx={{ minWidth: 120, flex: 1 }}>
            <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <TrendingUp color="primary" sx={{ fontSize: 32, mb: 1 }} />
                <Typography variant="h5" fontWeight="bold">
                    {stats.totalIssues}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    Всего
                </Typography>
            </CardContent>
        </Card>
        <Card sx={{ minWidth: 120, flex: 1 }}>
            <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Warning color="error" sx={{ fontSize: 32, mb: 1 }} />
                <Typography variant="h5" fontWeight="bold">
                    {stats.unassignedIssues}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    Не назначено
                </Typography>
            </CardContent>
        </Card>
        <Card sx={{ minWidth: 120, flex: 1 }}>
            <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <PriorityHigh color="warning" sx={{ fontSize: 32, mb: 1 }} />
                <Typography variant="h5" fontWeight="bold">
                    {stats.lowPriorityWithDeadline}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    Приоритет
                </Typography>
            </CardContent>
        </Card>
        <Card sx={{ minWidth: 120, flex: 1 }}>
            <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <GroupIcon color="success" sx={{ fontSize: 32, mb: 1 }} />
                <Typography variant="h5" fontWeight="bold">
                    {stats.activeMembers}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    Активные
                </Typography>
            </CardContent>
        </Card>
    </Stack>
);

interface IControlPanelProps {
    projects: IJiraProject[];
    selectedProject: IJiraProject | null;
    projectStats: IProjectStats | null;
    loading: boolean;
    onProjectChange: (project: IJiraProject) => void;
    onAutoAssign: () => void;
}

export const ControlPanel = ({
    projects,
    selectedProject,
    projectStats,
    loading,
    onProjectChange,
    onAutoAssign,
}: IControlPanelProps) => {
    const [confirmDialog, setConfirmDialog] = useState(false);

    const projectMap = useMemo(() => new Map(projects.map((p) => [p.key, p])), [projects]);
    
    const projectMenuItems = useMemo(
        () => projects.map((project) => (
            <MenuItem key={project.key} value={project.key}>
                {project.name} ({project.key})
            </MenuItem>
        )),
        [projects]
    );

    return (
        <Box sx={{ py: 3 }}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ mb: 3 }}>
                <FormControl sx={{ minWidth: 200, flex: 1 }}>
                    <InputLabel>Проект</InputLabel>
                    <Select
                        value={selectedProject?.key || ''}
                        onChange={(e) => {
                            const project = projectMap.get(e.target.value);
                            if (project) onProjectChange(project);
                        }}
                        disabled={loading}
                        label="Проект"
                    >
                        <MenuItem value="">Выберите проект</MenuItem>
                        {projectMenuItems}
                    </Select>
                </FormControl>

                <Button
                    variant="contained"
                    color="success"
                    size="large"
                    onClick={() => setConfirmDialog(true)}
                    disabled={
                        !selectedProject || loading || (projectStats?.unassignedIssues ?? 0) === 0
                    }
                    sx={{ minWidth: 200 }}
                >
                    🚀 Авто-назначение
                </Button>
            </Stack>

            {projectStats && (
                <Box>
                    <Typography variant="h6" gutterBottom>
                        Статистика
                    </Typography>
                    <StatisticsGrid stats={projectStats} />
                </Box>
            )}

            <Dialog open={confirmDialog} onClose={() => setConfirmDialog(false)}>
                <DialogTitle>Подтвердить авто-назначение</DialogTitle>
                <DialogContent>
                    <Typography gutterBottom>
                        Автоматически назначить все неназначенные задачи?
                    </Typography>
                    {projectStats && (
                        <Chip
                            label={`${projectStats.unassignedIssues} задач будут назначены`}
                            color="warning"
                            sx={{ mt: 2 }}
                        />
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setConfirmDialog(false)}>❌ Отмена</Button>
                    <Button
                        onClick={() => {
                            onAutoAssign();
                            setConfirmDialog(false);
                        }}
                        variant="contained"
                        color="success"
                    >
                        ✅ Подтвердить
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};
