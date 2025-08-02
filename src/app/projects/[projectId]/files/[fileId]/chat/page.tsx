import { notFound } from 'next/navigation';

import { Box } from '@mui/material';

import ChatInterface from '@/components/ChatInterface';
import Breadcrumbs from '@/components/Breadcrumbs';

import { mockProjects } from '@/libs/data/mockData';

async function getFileDetails(projectId: string, fileId: string) {
  const project = mockProjects.find((p) => p.id === projectId);
  if (!project) return null;
  const file = project.files.find((f) => f.id === fileId);
  if (!file) return null;
  return { projectName: project.name, fileName: file.name };
}

export default async function FileChatPage({ params }: { params: { projectId: string, fileId: string } }) {
  const fileDetails = await getFileDetails(params.projectId, params.fileId);

  if (!fileDetails) {
    notFound();
  }

  const { projectName, fileName } = fileDetails;
  const chatTargetId = `${params.projectId}-${params.fileId}`;
  
  const breadcrumbItems = [
    { label: 'Projects', href: '/projects' },
    { label: projectName, href: `/projects/${params.projectId}` },
    { label: fileName },
    { label: 'Chat' },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Breadcrumbs items={breadcrumbItems} />
      <ChatInterface
        targetId={chatTargetId}
        chatTitle={`Chat with: ${fileName}`}
        chatSubtitle={`From project: ${projectName}`}
      />
    </Box>
  );
}