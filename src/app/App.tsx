import React, { useState } from 'react';
import { IssuesPage } from '@pages/IssuesPage';
import { TeamPage } from '@pages/TeamPage';
import { AppBar, Toolbar, Typography, Tabs, Tab, Container, Box, Chip } from '@mui/material';
import { Assignment, Group } from '@mui/icons-material';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function TabPanel(props: TabPanelProps) {
    const { children, value, index } = props;

    return value === index ? <>{children}</> : null;
}

function App() {
    const [tabValue, setTabValue] = useState(0);
    const isDemo = import.meta.env.VITE_USE_MOCK === 'true';

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
            <AppBar position="static" color="default" elevation={1}>
                <Toolbar>
                    <Box sx={{ flexGrow: 1 }}>
                        <Typography
                            variant="h4"
                            component="h1"
                            sx={{ fontWeight: 'bold', color: 'primary.main' }}
                        >
                            Помощник Jira Проектов
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Оптимизируйте рабочий процесс управления проектами
                        </Typography>
                    </Box>
                    {isDemo && (
                        <Chip label="Демо Режим" color="success" variant="outlined" size="small" />
                    )}
                </Toolbar>
                <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)}>
                    <Tab icon={<Assignment />} label="Задачи" />
                    <Tab icon={<Group />} label="Команда" />
                </Tabs>
            </AppBar>

            <Container maxWidth="xl" sx={{ py: 3 }}>
                <TabPanel value={tabValue} index={0}>
                    <IssuesPage />
                </TabPanel>
                <TabPanel value={tabValue} index={1}>
                    <TeamPage />
                </TabPanel>
            </Container>
        </Box>
    );
}

export default App;
