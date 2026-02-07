import React from 'react';

import { Box } from '@mui/material'

import { useTheme } from '@mui/material/styles'

export interface IMessageProps {
  text: string;
  isAuthor?: boolean;
}

export const Message: React.FC<IMessageProps> = (props) => {
  const { text, isAuthor } = props;

  const theme = useTheme();

  return (
    <Box sx={{borderWidth: 1, borderColor: theme.palette.primary.contrastText, borderRadius: theme.shape.borderRadius}}>{text}</Box>
  );
}
