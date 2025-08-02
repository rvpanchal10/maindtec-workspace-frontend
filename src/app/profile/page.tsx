import { Box, Container, Typography } from '@mui/material';

import ProfileForm from '@/components/ProfileForm';

export default function ProfilePage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }} color="text.primary">
          User Profile
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Update your personal information.
        </Typography>
        <ProfileForm />
      </Box>
    </Container>
  );
}