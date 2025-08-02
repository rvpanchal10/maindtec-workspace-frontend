import { notFound } from 'next/navigation';

import { Box } from '@mui/material';

import ChatInterface from '@/components/ChatInterface';
import Breadcrumbs from '@/components/Breadcrumbs';

import { mockProjects } from '@/libs/data/mockData';

async function getProjectName(id: string): Promise<string | null> {
  const project = mockProjects.find((p) => p.id === id);
  return project ? project.name : null;
}

export default async function ProjectChatPage({
  params,
}: {
  params: { projectId: string };
}) {
  const projectName = await getProjectName(params.projectId);

  if (!projectName) {
    notFound();
  }

  const breadcrumbItems = [
    { label: 'Projects', href: '/projects' },
    { label: projectName, href: `/projects/${params.projectId}` },
    { label: 'Chat' },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Breadcrumbs items={breadcrumbItems} />
      <ChatInterface
        targetId={params.projectId}
        chatTitle={`Chat with ${projectName}`}
        chatSubtitle="This AI has context of all files in this project."
      />
    </Box>
  );
}