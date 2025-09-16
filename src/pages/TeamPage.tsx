import { useEffect } from 'react';
import { TeamOverview } from '@widgets/team-overview/ui/TeamOverview';
import { useStore } from '@shared/lib/store';
import { Box, Typography, Alert } from '@mui/material';

export const TeamPage = () => {
    const { teamMembers, loading, selectedProject, error, loadTeamStats } = useStore();
    
    // Загружаем общую статистику команды если проект не выбран
    useEffect(() => {
        if (!selectedProject) {
            loadTeamStats();
        }
    }, [selectedProject, loadTeamStats]);

    if (error) {
        return (
            <Box sx={{ p: 3 }}>
                <Alert severity="error">{error}</Alert>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4" component="h2" fontWeight="bold" gutterBottom>
                    Обзор Команды
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Управляйте участниками команды и распределением рабочей нагрузки
                    {selectedProject ? (
                        <Typography component="span" color="primary" sx={{ ml: 1 }}>
                            (Проект: {selectedProject.name || 'Неизвестный'})
                        </Typography>
                    ) : (
                        <Typography component="span" color="info.main" sx={{ ml: 1 }}>
                            (Суммарная статистика по всем проектам)
                        </Typography>
                    )}
                </Typography>
            </Box>
            <TeamOverview teamMembers={teamMembers || []} loading={loading?.team || false} />
        </Box>
    );
};
