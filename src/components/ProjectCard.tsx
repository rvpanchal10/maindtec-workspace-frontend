'use client'

import React from 'react';

import { Card, CardContent, Typography, Stack, Box, Avatar, Chip } from '@mui/material';

import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';

import { ProjectType } from '@/libs/data/mockData';

type Props = {
  project: ProjectType;
};

const typeStyles: { [key: string]: { backgroundColor: string; color: string } } = {
  'Web design': { backgroundColor: '#E3F2FD', color: '#1565C0' },
  'Dashboard': { backgroundColor: '#E8F5E9', color: '#2E7D32' },
  'Mobile App': { backgroundColor: '#FFF3E0', color: '#EF6C00' },
  'default': { backgroundColor: '#F5F5F5', color: '#616161' },
};

const ProjectCard = React.memo(({ project }: Props) => {
  const currentStyle = typeStyles[project.type] || typeStyles.default;

  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
        borderRadius: 4,
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
          transform: 'translateY(-4px)',
          borderColor: 'primary.main',
        },
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Stack direction="row" justifyContent="space-between" alignItems="start" mb={2}>
          <Avatar sx={{ bgcolor: 'primary.light', color: 'primary.main' }}>
            <FolderOutlinedIcon />
          </Avatar>
          <Chip label={project.type} size="small" sx={{ ...currentStyle, fontWeight: 600, fontSize: 11 }} />
        </Stack>

        <Box sx={{ flexGrow: 1, mb: 3 }}>
          <Typography variant="h6" component="h3" fontWeight="600" gutterBottom>
            {project.name}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: '2',
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: '40px',
            }}
          >
            {project.description}
          </Typography>
        </Box>
        <Box sx={{ pt: 2 }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <InsertDriveFileOutlinedIcon
              fontSize="small"
              sx={{ color: 'primary.main' }}
            />
            <Typography
              variant="body2"
              fontWeight={500}
              sx={{ color: 'text.secondary' }}
            >
              {project.files.length} {project.files.length === 1 ? 'file' : 'files'}
            </Typography>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
});

ProjectCard.displayName = 'ProjectCard';

export default ProjectCard;