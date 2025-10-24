// Главная страница (Рабочий стол)
import React, { useState } from 'react';
import { Tabs, Tab, Box, List, ListItem, ListItemText, Button, Select, MenuItem, Typography } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { tasks, sprints } from '../data/mockData';

const Home = () => {
  const [tab, setTab] = useState(0);
  const [filter, setFilter] = useState('all'); // 'all', 'my', 'team'
  const [selectedUser, setSelectedUser] = useState('');

  const doneTasks = tasks.filter(t => t.status === 'done');
  const sprintInfo = sprints[0]; // Текущий спринт

  const chartData = doneTasks.reduce((acc, task) => {
    const assignee = task.assignee;
    acc[assignee] = (acc[assignee] || 0) + 1;
    return acc;
  }, {});

  const filteredTasks = filter === 'my' && selectedUser
  ? doneTasks.filter(t => t.assignee === selectedUser)
  : doneTasks;

  return (
    <Box>
      <Typography variant="h4">Панель инструментов</Typography>
      <Tabs value={tab} onChange={(e, v) => setTab(v)}>
        <Tab label="Product" />
        <Tab label="Backlog" />
      </Tabs>
      <Box mt={2}>
        <Select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <MenuItem value="all">Команда</MenuItem>
          <MenuItem value="my">Мои проблемы</MenuItem>
        </Select>
        {filter === 'my' && (
          <Select value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
            {/* Добавьте пользователей */}
            <MenuItem value="User1">Пользователь1</MenuItem>
          </Select>
        )}
      </Box>
      <List>
        {filteredTasks.map(task => (
          <ListItem key={task.id}>
            <ListItemText primary={task.title} secondary={task.description} />
          </ListItem>
        ))}
      </List>
      <Typography>Спринт: {sprintInfo.name}, Цели: {sprintInfo.goal}</Typography>
      <BarChart width={600} height={300} data={Object.entries(chartData).map(([name, value]) => ({ name, value }))}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#8884d8" />
      </BarChart>
    </Box>
  );
};

export default Home;

