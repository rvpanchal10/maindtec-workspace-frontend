'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';

import HomeIcon from '@mui/icons-material/Home';
import FolderIcon from '@mui/icons-material/Folder';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import {
  Box,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
} from '@mui/material';

import { selectUser } from '@/redux/userSlice';

const navItems = [
  { label: 'Home', href: '/', icon: <HomeIcon /> },
  { label: 'Projects', href: '/projects', icon: <FolderIcon /> },
];

interface SidebarProps {
  handleClose?: () => void;
}

export default function Sidebar({ handleClose }: SidebarProps) {
  const pathname = usePathname();
  const user = useSelector(selectUser);

  return (
    <Box
      sx={{
        width: 240,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'white',
        borderRight: '1px solid #e2e8f0',
      }}
    >
      <Box>
        <Box sx={{ px: 3, display: 'flex', alignItems: 'center', height: '64px' }}>
          <Typography
            variant="h5"
            className="!font-extrabold"
            sx={{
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
        </Box>
        <Divider />
      </Box>

      <List 
        sx={{ 
          p: 1, 
          flexGrow: 1,
          overflowY: 'auto', 
        }}
      >
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <ListItem key={item.href} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                  component={Link}
                  href={item.href}
                  onClick={handleClose}
                  sx={{
                    py: 1,
                    px: 2,
                    borderRadius: '8px',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'color 0.2s ease-in-out, background-color 0.2s ease-in-out',
                    color: isActive ? '#073C83' : '#475569',
                    backgroundColor: isActive ? 'rgba(7, 60, 131, 0.08)' : 'transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(7, 60, 131, 0.08)',
                      color: '#073C83', 
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      top: '15%',
                      bottom: '15%',
                      width: '4px',
                      borderRadius: '2px',
                      background: 'linear-gradient(180deg, #073C83, #7A2357, #D20F35)',
                      transform: isActive ? 'scaleY(1)' : 'scaleY(0)',
                      transformOrigin: 'center',
                      transition: 'transform 0.25s ease',
                    },
                    '&:hover::before': {
                      transform: 'scaleY(1)',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 'auto', mr: 2, color: 'inherit' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontWeight: isActive ? 600 : 500,
                    }}
                  />
                </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box sx={{ borderTop: '1px solid #e2e8f0' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
          <Avatar sx={{ width: 36, height: 36 }}>
            <AccountCircleIcon />
          </Avatar>
          <Box sx={{ ml: 1.5, overflow: 'hidden' }}>
            <Typography
              noWrap
              variant="body2"
              className="font-semibold text-gray-800"
            >
              {`${user.firstName} ${user.lastName}`}
            </Typography>
            <Link href="/profile" passHref>
              <Typography
                variant="caption"
                className="text-gray-500 hover:text-blue-600 cursor-pointer"
              >
                View Profile
              </Typography>
            </Link>
          </Box>
          {/* <Box sx={{ ml: 1.5 }}>
            <Typography variant="body2" className="font-semibold text-gray-800">
              John Doe
            </Typography>
            <Typography variant="caption" className="text-gray-500">
              View Profile
            </Typography>
          </Box> */}
        </Box>
      </Box>
    </Box>
  );
}