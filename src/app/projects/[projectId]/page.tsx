import { notFound } from 'next/navigation';
import Link from 'next/link';

import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Button,
  Divider,
  Container,
} from '@mui/material';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';

import BrandButton from '@/components/BrandButton';
import Breadcrumbs from '@/components/Breadcrumbs';

import { mockProjects, ProjectType } from '@/libs/data/mockData';

async function getProjectById(id: string): Promise<ProjectType | undefined> {
  return mockProjects.find((p) => p.id === id);
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: { projectId: string };
}) {
  const project = await getProjectById(params.projectId);

  if (!project) {
    notFound();
  }

  const breadcrumbItems = [
    { label: 'Projects', href: '/projects' },
    { label: project.name },
  ];

  return (
    <>
      <Breadcrumbs items={breadcrumbItems} />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }} color="text.primary">
            {project.name}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {project.description}
          </Typography>
        </Box>

        <Box sx={{ mb: 6 }}>
          <Link href={`/projects/${project.id}/chat`} passHref>
            <BrandButton>Chat with this Project</BrandButton>
          </Link>
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }} color="text.primary">
          Project Files
        </Typography>

        <Paper variant="outlined" sx={{ borderRadius: 3, bgcolor: 'white' }}>
          <List disablePadding>
            {project.files.map((file, index) => (
              <Box key={file.id}>
                <ListItem
                  sx={{
                    py: 2,
                    px: 2.5,
                    transition: 'background-color 0.2s',
                    '&:hover': { bgcolor: 'action.hover' },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: 'primary.main' }}>
                    <DescriptionOutlinedIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={file.name}
                    primaryTypographyProps={{ fontWeight: 500 }}
                  />
                  <Button
                    component={Link}
                    href={`/projects/${project.id}/files/${file.id}/chat`}
                    size="small"
                    variant="text"
                    sx={{ ml: 2, textTransform: 'none' }}
                  >
                    Chat
                  </Button>
                </ListItem>
                {index < project.files.length - 1 && <Divider />}
              </Box>
            ))}
            {project.files.length === 0 && (
              <Typography sx={{ p: 3, color: 'text.secondary' }}>
                No files found in this project.
              </Typography>
            )}
          </List>
        </Paper>
      </Container>
    </>
  );
}