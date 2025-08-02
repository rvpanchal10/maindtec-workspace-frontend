'use client';

import Link from 'next/link';

import { Button, Container, Typography, Box } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';

export default function LandingPage() {
  return (
    <Container maxWidth="md" sx={{ textAlign: 'center', py: { xs: 8, sm: 12 } }}>
      <Box sx={{ mb: 6 }}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 'bold',
            mb: 2,
            background: 'linear-gradient(180deg, #073C83, #7A2357, #D20F35)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textFillColor: 'transparent',
            display: 'inline-block',
          }}
        >
          MAindTec
        </Typography>

        <Typography variant="h5" color="text.secondary">
          Chat with your project files. Explore, review, and collaborate – all in one intuitive interface.
        </Typography>
      </Box>

      <Link href="/projects" passHref>
        <Button
          variant="contained"
          size="large"
          endIcon={<ArrowForward className="transition-transform group-hover:translate-x-1"/>}
          className="group"
          sx={{
            color: 'white',
            fontWeight: 'bold',
            px: 5,
            py: 1.5,
            borderRadius: 3,
            border: 'none',
            background: 'linear-gradient(90deg, #073C83, #7A2357, #D20F35)',
            backgroundSize: '200% 200%',
            transition: 'background-position 0.5s ease',
            '&:hover': {
              backgroundPosition: 'right center',
            },
          }}
        >
          View Projects
        </Button>
      </Link>
    </Container>
  );
}