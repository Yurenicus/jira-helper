import { useMemo } from 'react';
import type { ITeamMember } from '@shared/lib/types';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Avatar,
    Chip,
    LinearProgress,
    Stack,
    CircularProgress,
} from '@mui/material';
import { Group, CheckCircle, Assignment } from '@mui/icons-material';

const HIGH_ACTIVITY_THRESHOLD = 70;
const MEDIUM_ACTIVITY_THRESHOLD = 40;

interface TeamOverviewProps {
    teamMembers: ITeamMember[];
    loading: boolean;
}

export const TeamOverview = ({ teamMembers = [], loading }: TeamOverviewProps) => {
    const { activeMembers, totalAssignedIssues } = useMemo(() => ({
        activeMembers: teamMembers.filter((m) => m?.active),
        totalAssignedIssues: teamMembers.reduce((sum, m) => sum + (m?.assignedIssues || 0), 0),
    }), [teamMembers]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Stack spacing={3}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                <Card sx={{ flex: 1 }}>
                    <CardContent sx={{ textAlign: 'center' }}>
                        <Group color="primary" sx={{ fontSize: 32, mb: 1 }} />
                        <Typography variant="h4" fontWeight="bold">
                            {teamMembers.length}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Всего Участников
                        </Typography>
                    </CardContent>
                </Card>
                <Card sx={{ flex: 1 }}>
                    <CardContent sx={{ textAlign: 'center' }}>
                        <CheckCircle color="success" sx={{ fontSize: 32, mb: 1 }} />
                        <Typography variant="h4" fontWeight="bold">
                            {activeMembers.length}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Активные
                        </Typography>
                    </CardContent>
                </Card>
                <Card sx={{ flex: 1 }}>
                    <CardContent sx={{ textAlign: 'center' }}>
                        <Assignment color="warning" sx={{ fontSize: 32, mb: 1 }} />
                        <Typography variant="h4" fontWeight="bold">
                            {totalAssignedIssues}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Назначено Задач
                        </Typography>
                    </CardContent>
                </Card>
            </Stack>

            <Box>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                    Участники Команды
                </Typography>
                <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 2 }}>
                    {teamMembers.map((member, index) => {
                        const activityValue = member.activity ?? 0;
                        const key = member.accountId || `member-${index}`;
                        return (
                            <Card key={key} sx={{ minWidth: 280, flex: '1 1 300px' }}>
                                <CardContent>
                                    <Stack
                                        direction="row"
                                        spacing={2}
                                        alignItems="center"
                                        sx={{ mb: 2 }}
                                    >
                                        <Avatar
                                            src={member.avatarUrls?.['48x48']}
                                            alt={member.displayName}
                                            sx={{ width: 48, height: 48 }}
                                        >
                                            {member.displayName?.charAt(0) || '?'}
                                        </Avatar>
                                        <Box sx={{ flex: 1 }}>
                                            <Typography variant="h6" fontWeight="bold">
                                                {member.displayName}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {member.emailAddress}
                                            </Typography>
                                        </Box>
                                    </Stack>

                                    <Stack spacing={2}>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Chip
                                                label={member.active ? 'Активный' : 'Неактивный'}
                                                color={member.active ? 'success' : 'default'}
                                                size="small"
                                            />
                                            <Typography variant="body2" color="text.secondary">
                                                {member.assignedIssues ?? 0} задач
                                            </Typography>
                                        </Stack>

                                        <Box>
                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                                sx={{ mb: 1 }}
                                            >
                                                <Typography variant="body2" color="text.secondary">
                                                    Активность
                                                </Typography>
                                                <Typography variant="body2" fontWeight="bold">
                                                    {activityValue}%
                                                </Typography>
                                            </Stack>
                                            <LinearProgress
                                                variant="determinate"
                                                value={activityValue}
                                                color={
                                                    activityValue > HIGH_ACTIVITY_THRESHOLD
                                                        ? 'success'
                                                        : activityValue > MEDIUM_ACTIVITY_THRESHOLD
                                                          ? 'warning'
                                                          : 'error'
                                                }
                                            />
                                        </Box>
                                    </Stack>
                                </CardContent>
                            </Card>
                        );
                    })}
                </Stack>
            </Box>
        </Stack>
    );
};
