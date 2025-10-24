// Форма создания задачи (модальное окно)
import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';
import ReusableInput from './ReusableInput';
import { tasks } from '../data/mockData'; // Импорт для обновления
import { TextFields } from '@mui/icons-material';

const generateId = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const nums = '123456789';
  let id = '';
  for (let i = 0; i < 2; i++) id += letters[Math.floor(Math.random() * 26)];
  for (let i = 0; i < 4; i++) id += nums[Math.floor(Math.random() * 9)];
  return id;
};

const TaskForm = ({ open, onClose, onSubmit, currentSprintEnd }) => {
  const [formData, setFormData] = useState({
    title: '', subtitle: '', author: '', assignee: '', estimatedHours: '', description: '', comments: '', watchers: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleTimeChange = (e) => {
    const hours = parseInt(e.target.value) || 0;
    let displayTime = '';
    if (hours > 8) {
      const days = Math.floor(hours / 8);
      const remHours = hours % 8;
      displayTime = `${days}д ${remHours > 0 ? remHours + 'ч' : ''}`;
    } else {
      displayTime = `${hours}ч`;
    }
    setFormData({ ...formData, estimatedTime: displayTime, estimatedHours: hours });
  };

  const validateSprintTime = () => {
    const taskHours = parseInt(formData.estimatedHours) || 0;
    // Mock: предположим currentSprintEnd в часах
    const remainingSprintHours = 40; 
    if (taskHours > remainingSprintHours) {
      setError('Not enough time in sprint!');
      return false;
    }
    const left = remainingSprintHours - taskHours;
    alert(`Remaining sprint time after adding: ${left} hours`);
    return true;
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.description || formData.description.length < 40) {
      setError('Fill required fields correctly');
      return;
    }
    if (!validateSprintTime()) return;
    onSubmit({ ...formData, id: generateId(), status: 'active' });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Создать задачу</DialogTitle>
      <DialogContent>
        <ReusableInput label="Title" name="title" value={formData.title} onChange={handleChange} required />
        <ReusableInput label="Subtitle" name="subtitle" value={formData.subtitle} onChange={handleChange} required />
        <ReusableInput label="Author" name="author" value={formData.author} onChange={handleChange} required />
        <ReusableInput label="Assignee" name="assignee" value={formData.assignee} onChange={handleChange} required />
        <TextFields label="Estimated Hours" type="number" value={formData.estimatedHours} onChange={handleTimeChange} fullWidth margin="normal" />
        <p>Display: {formData.estimatedTime}</p>
        <ReusableInput label="Description" name="description" value={formData.description} onChange={handleChange} required minLength={40} multiline rows={4} />
        <ReusableInput label="Comments" name="comments" value={formData.comments} onChange={handleChange} minLength={40} multiline rows={3} />
        <ReusableInput label="Watchers (comma-separated)" name="watchers" value={formData.watchers} onChange={handleChange} />
        {error && <p style={{color: 'red'}}>{error}</p>}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Выход</Button>
        <Button onClick={handleSubmit}>Создать</Button>
      </DialogActions>
    </Dialog>
  );
};

export default TaskForm;

