// Страница Активный спринт
import React, { useState } from 'react';
import { Button, Typography } from '@mui/material';
import KanbanBoard from '../components/KanbanBoard';
import TaskForm from '../components/TaskForm';
import SprintForm from '../components/SprintForm';
import { tasks } from '../data/mockData';

const ActiveSprint = () => {
  const [openTask, setOpenTask] = useState(false);
  const [openSprint, setOpenSprint] = useState(false);
  const [activeTasks, setActiveTasks] = useState(tasks.filter(t => t.status !== 'done'));
  const [filterUser, setFilterUser] = useState('');

  const handleTaskSubmit = (newTask) => {
    setActiveTasks([...activeTasks, newTask]);
  };

  const handleSprintSubmit = (newSprint) => {
    // Обновить спринты
    console.log('New sprint:', newSprint);
  };

  const handleFilter = (user) => {
    setFilterUser(user);
  };

  return (
    <div>
      <Typography variant="h4">Активные задачи</Typography>
      <Button onClick={() => setOpenTask(true)}>Добавить задачу</Button>
      <Button onClick={() => setOpenSprint(true)}>Добавить спринт</Button>
      <KanbanBoard tasks={activeTasks} onFilter={handleFilter} />
      <TaskForm open={openTask} onClose={() => setOpenTask(false)} onSubmit={handleTaskSubmit} currentSprintEnd="2023-10-15" />
      <SprintForm open={openSprint} onClose={() => setOpenSprint(false)} onSubmit={handleSprintSubmit} />
    </div>
  );
};

export default ActiveSprint;

