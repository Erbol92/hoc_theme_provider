import React from 'react';
import { type WithThemeProps } from '../Hoc/WithTheme/WithTheme';

interface ThemedButtonProps extends WithThemeProps {
  label: string;
}

export const ThemedButton: React.FC<ThemedButtonProps> = ({ theme, label }) => {
  return (
    <button
      style={{
        backgroundColor: theme === 'dark' ? '#333' : '#fff',
        color: theme === 'dark' ? '#fff' : '#000',
      }}
    >
      {label}
    </button>
  );
};
