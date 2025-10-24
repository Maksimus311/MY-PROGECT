// Форма создания спринта
import React, { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';
import ReusableInput from './ReusableInput';

const SprintForm = ({ open, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({ name: '', goal: '', startDate: '', endDate: '', duration: '' });

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'startDate' || name === 'endDate') {
      const start = new Date(formData.startDate);
      const end = new Date(value);
      if (name === 'endDate' && start && end) {
        const diffTime = end - start;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setFormData(prev => ({ ...prev, duration: `${diffDays} days` }));
      }
    }
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.goal || !formData.startDate || !formData.endDate) {
      alert('Fill required fields');
      return;
    }
    // Валидация дат: end > start
    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      alert('End date must be after start');
      return;
    }
    onSubmit(formData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Создать спринт</DialogTitle>
      <DialogContent>
        <ReusableInput label="Name" name="name" value={formData.name} onChange={handleDateChange} required />
        <ReusableInput label="Goal" name="goal" value={formData.goal} onChange={handleDateChange} required multiline />
        <ReusableInput label="Start Date" name="startDate" type="date" value={formData.startDate} onChange={handleDateChange} required />
        <ReusableInput label="End Date" name="endDate" type="date" value={formData.endDate} onChange={handleDateChange} required />
        <p>Duration: {formData.duration}</p>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Выход</Button>
        <Button onClick={handleSubmit}>Создать</Button>
      </DialogActions>
    </Dialog>
  );
};

export default SprintForm;

