// Переиспользуемый компонент для полей ввода (с валидацией)
import React from 'react';
import { TextField } from '@mui/material';

const ReusableInput = ({ label, value, onChange, required = false, minLength = 0, type = 'text', error = false, helperText = '' }) => {
  const validate = (val) => {
    if (required && !val) return 'Required';
    if (minLength > 0 && val && val.length < minLength) return `Min ${minLength} chars`;
    return '';
  };

  const inputError = error || validate(value);
  return (
    <TextField
      label={label}
      value={value}
      onChange={onChange}
      required={required}
      type={type}
      error={!!inputError}
      helperText={inputError || helperText}
      fullWidth
      margin="normal"
    />
  );
};

export default ReusableInput;

