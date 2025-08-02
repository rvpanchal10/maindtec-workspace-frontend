'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSelector } from 'react-redux';

import Link from 'next/link';

import {
  Typography,
  Container,
  Box,
  TextField,
  Grid,
  Pagination,
} from '@mui/material';

import ProjectCard from '@/components/ProjectCard';

import { useDebounce } from '@/hooks/useDebounce';
import { RootState } from '@/redux/store';

const ITEMS_PER_PAGE = 6;

export default function ProjectsPage() {
  const projects = useSelector((state: RootState) => state?.projects.projects);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const filteredProjects = useMemo(() => {
    if (!debouncedSearchTerm) {
      return projects;
    }
    return projects.filter(
      (project) =>
        project.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    );
  }, [projects, debouncedSearchTerm]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearchTerm]);

  const pageCount = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const paginatedProjects = filteredProjects.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box className="mb-8">
        <Typography variant="h4" component="h1" color="text.primary" className="!font-bold mb-1">
          Projects
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your projects and collaborate with your team.
        </Typography>
      </Box>

      <Box className="mb-8">
        <TextField
          fullWidth
          label="Search projects by name or description..."
          variant="outlined"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-white"
          inputProps={{ 'data-cy': 'search-input' }}
        />
      </Box>

      <Grid container spacing={3}>
        {paginatedProjects.map((project) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.id}>
            <Link href={`/projects/${project.id}`} className="no-underline">
              <ProjectCard project={project} />
            </Link>
          </Grid>
        ))}
      </Grid>

      {filteredProjects.length === 0 && (
        <Box className="w-full text-center p-12 bg-gray-50 rounded-lg border border-dashed">
          <Typography variant="h6" className="text-gray-600">
            No projects found
          </Typography>
        </Box>
      )}

      {pageCount > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}
    </Container>
  );
}