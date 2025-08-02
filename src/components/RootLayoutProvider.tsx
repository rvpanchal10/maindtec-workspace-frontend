'use client';

import { useState } from 'react';
import { Provider } from 'react-redux';

import { Box, Drawer } from '@mui/material';

import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

import { store } from '@/redux/store';

const drawerWidth = 240;

export default function RootLayoutProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Provider store={store}>
      <Box sx={{ display: 'flex', height: '100vh' }}>
        <Box
          component="nav"
          sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        >
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{
              display: { xs: 'block', sm: 'none' },
              '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: drawerWidth,
              },
            }}
          >
            <Sidebar handleClose={handleDrawerToggle} />
          </Drawer>

          <Drawer
            variant="permanent"
            sx={{
              display: { xs: 'none', sm: 'block' },
              '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: drawerWidth,
                borderWidth: 0,
              },
            }}
            open
          >
            <Sidebar />
          </Drawer>
        </Box>

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            height: '100vh',
          }}
        >
          <Header onDrawerToggle={handleDrawerToggle} />
          <Box
            sx={{
              flexGrow: 1,
              overflowY: 'auto',
              p: 3,
              bgcolor: '#F9FAFB',
            }}
          >
            {children}
          </Box>
        </Box>
      </Box>
    </Provider>
  );
}