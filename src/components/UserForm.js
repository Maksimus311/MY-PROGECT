// Форма добавления участника
import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';
import ReusableInput from './ReusableInput';

const UserForm = ({ open, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({ fullName: '', position: '', department: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!formData.fullName) {
      alert('Name required');
      return;
    }
    onSubmit(formData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Добавить пользователя</DialogTitle>
      <DialogContent>
        <ReusableInput label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} required />
        <ReusableInput label="Position" name="position" value={formData.position} onChange={handleChange} />
        <ReusableInput label="Department" name="department" value={formData.department} onChange={handleChange} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Выход</Button>
        <Button onClick={handleSubmit}>Добавить</Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserForm;

