// Панель администратора
import React, { useState } from 'react';
import { Button, Typography } from '@mui/material';
import TaskForm from '../components/TaskForm';
import SprintForm from '../components/SprintForm';
import UserForm from '../components/UserForm';
import { sprints } from '../data/mockData';

const AdminPanel = () => {
  const [openTask, setOpenTask] = useState(false);
  const [openSprint, setOpenSprint] = useState(false);
  const [openUser, setOpenUser] = useState(false);
  const currentSprintEnd = sprints[0]?.endDate || '';

  const handleTaskSubmit = (newTask) => {
    console.log('Admin task created:', newTask);
  };

  const handleSprintSubmit = (newSprint) => {
    console.log('Admin sprint created:', newSprint);
  };

  const handleUserSubmit = (newUser) => {
    console.log('Admin user added:', newUser);
  };

  return (
    <div>
      <Typography variant="h4">Панель администратора</Typography>
      <Button onClick={() => setOpenTask(true)}>Создать задачу</Button>
      <Button onClick={() => setOpenSprint(true)}>Создать спринтн</Button>
      <Button onClick={() => setOpenUser(true)}>Добавить пользователя</Button>
      <TaskForm open={openTask} onClose={() => setOpenTask(false)} onSubmit={handleTaskSubmit} currentSprintEnd={currentSprintEnd} />
      <SprintForm open={openSprint} onClose={() => setOpenSprint(false)} onSubmit={handleSprintSubmit} />
      <UserForm open={openUser} onClose={() => setOpenUser(false)} onSubmit={handleUserSubmit} />
    </div>
  );
};

export default AdminPanel;
