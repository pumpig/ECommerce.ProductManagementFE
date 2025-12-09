import React from 'react';
import { TextField, type TextFieldProps } from '@mui/material';

interface InputProps extends Omit<TextFieldProps, 'variant' | 'error'> {
  label?: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({ label, error, ...props }) => {
  return (
    <TextField
      {...props}
      label={label}
      error={!!error}
      helperText={error}
      fullWidth
      variant="outlined"
      size="small"
    />
  );
};

export default Input;
