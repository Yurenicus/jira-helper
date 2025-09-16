import { useMemo } from 'react';
import { useStore } from '@shared/lib/store';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    List,
    ListItem,
    ListItemButton,
    ListItemAvatar,
    ListItemText,
    Avatar,
    Typography,
} from '@mui/material';

interface IAssigneeModalProps {
    open: boolean;
    issueKey: string;
    onClose: () => void;
    onAssign: (issueKey: string, accountId: string) => void;
}

export const AssigneeModal = ({ open, issueKey, onClose, onAssign }: IAssigneeModalProps) => {
    const { teamMembers } = useStore();

    const activeMembers = useMemo(() => teamMembers.filter((m) => m.active), [teamMembers]);

    const handleAssign = (accountId: string) => {
        onAssign(issueKey, accountId);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>Назначить задачу {issueKey}</DialogTitle>
            <DialogContent>
                {activeMembers.length === 0 ? (
                    <Typography color="text.secondary" sx={{ p: 2, textAlign: 'center' }}>
                        Нет доступных участников команды
                    </Typography>
                ) : (
                    <List>
                        {activeMembers.map((member) => (
                            <ListItem key={member.accountId} disablePadding>
                                <ListItemButton onClick={() => handleAssign(member.accountId)}>
                                    <ListItemAvatar>
                                        <Avatar
                                            src={member.avatarUrls?.['48x48']}
                                            alt={member.displayName}
                                        >
                                            {member.displayName?.charAt(0) || '?'}
                                        </Avatar>
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={member.displayName}
                                        secondary={`${member.assignedIssues} назначенных задач`}
                                    />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>❌ Отмена</Button>
            </DialogActions>
        </Dialog>
    );
};
