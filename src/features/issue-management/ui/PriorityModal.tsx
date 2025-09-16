import { HIGH_PRIORITY_ID } from '@shared/lib/constants';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Chip,
} from '@mui/material';

interface IPriorityModalProps {
    open: boolean;
    issueKey: string;
    onClose: () => void;
    onUpdatePriority: (issueKey: string, priorityId: string) => void;
}

const PRIORITY_OPTIONS = [
    { id: '2', name: 'Высокий' },
    { id: '3', name: 'Средний' },
];

export const PriorityModal = ({
    open,
    issueKey,
    onClose,
    onUpdatePriority,
}: IPriorityModalProps) => {
    const handleUpdatePriority = (priorityId: string) => {
        onUpdatePriority(issueKey, priorityId);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>Обновить приоритет для {issueKey}</DialogTitle>
            <DialogContent>
                <List>
                    {PRIORITY_OPTIONS.map((priority) => (
                        <ListItem key={priority.id} disablePadding>
                            <ListItemButton onClick={() => handleUpdatePriority(priority.id)}>
                                <ListItemText
                                    primary={
                                        <Chip
                                            label={priority.name}
                                            color={
                                                priority.id === HIGH_PRIORITY_ID
                                                    ? 'error'
                                                    : 'warning'
                                            }
                                            size="small"
                                        />
                                    }
                                    secondary={`Установить приоритет ${priority.name}`}
                                />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>❌ Отмена</Button>
            </DialogActions>
        </Dialog>
    );
};
