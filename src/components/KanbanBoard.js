// Доска Kanban для активных задач
import React, { useState } from 'react';
import { Grid, Card, CardContent, Typography, Button, Chip } from '@mui/material';
import { tasks, users } from '../data/mockData';

const KanbanBoard = ({ tasks: activeTasks, onFilter }) => {
  const [filterUser, setFilterUser] = useState('');

  const columns = ['Действие', 'Прогресс', 'Сделано'];
  const groupedTasks = columns.reduce((acc, col) => {
    acc[col] = activeTasks.filter(task => task.status === col.toLowerCase().replace(' ', ''));
    return acc;
  }, {});

  return (
    <div>
      <Button onClick={() => { setFilterUser(''); onFilter(''); }}>Все:</Button>
      {users.map(user => (
        <Button key={user.id} onClick={() => { setFilterUser(user.fullName); onFilter(user.fullName); }}>
          {user.fullName}
        </Button>
      ))}
      <Grid container spacing={2}>
        {columns.map(col => (
          <Grid item xs={4} key={col}>
            <Typography variant="h6">{col}</Typography>
            {groupedTasks[col].filter(task => !filterUser || task.assignee === filterUser).map(task => (
              <Card key={task.id}>
                <CardContent>
                  <Typography>{task.title}</Typography>
                  <Chip label={task.assignee} />
                  <Typography>{task.estimatedTime}</Typography>
                </CardContent>
              </Card>
            ))}
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default KanbanBoard;

