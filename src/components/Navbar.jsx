"use client";

import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import ListItemIcon from '@mui/material/ListItemIcon';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Settings from '@mui/icons-material/Settings';
import Logout from '@mui/icons-material/Logout';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useAuth } from "@/contexts/AuthContext";

const drawerWidth = 260;

export default function Navbar({ handleDrawerToggle, title }) {
  const { user, signOut } = useAuth();
  const userName = user?.name || "User";
  const userEmail = user?.email || "user@example.com";
  
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleClose = () => {
    setAnchorEl(null);
  };


  const [greeting, setGreeting] = React.useState("Halo");

  React.useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 4 && hour < 11) setGreeting("Selamat Pagi");
    else if (hour >= 11 && hour < 15) setGreeting("Selamat Siang");
    else if (hour >= 15 && hour < 18) setGreeting("Selamat Sore");
    else setGreeting("Selamat Malam");
  }, []);

  return (
    <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: 'transparent',
          color: 'text.primary',
          boxShadow: 'none',
        }}
      >
        <Toolbar sx={{ height: 80 }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          
          
          
          <Box sx={{ display: 'flex', flexDirection: 'column', ml: { xs: 0, sm: 2 } }}>
             <Typography variant="h5" color="text.primary" fontWeight="800" sx={{ letterSpacing: '-0.02em' }}>
                {greeting}, <Box component="span" sx={{ color: '#89B4FA' }}>{user?.name || "User"}</Box>
             </Typography>
          </Box>

          <Box sx={{ flexGrow: 1 }} />
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
             
             <Tooltip title="Account settings">
                <Box 
                    sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: 1.5, 
                        bgcolor: 'rgba(30, 30, 46, 0.6)',
                        backdropFilter: 'blur(12px)',
                        p: 0.75, 
                        pr: 2.5,
                        pl: 0.75,
                        borderRadius: 50,
                        transition: 'none',
                        border: '1px solid rgba(137, 180, 250, 0.2)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    }}
                >
                    <Avatar src={user?.image} sx={{ 
                        bgcolor: 'secondary.main', 
                        width: 36, 
                        height: 36, 
                        fontSize: '1rem',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)' 
                    }}>
                        {userName[0]}
                    </Avatar>
                    <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                        <Typography variant="body2" fontWeight="600" sx={{ lineHeight: 1.2 }}>{userName}</Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>{userEmail}</Typography>
                    </Box>
                </Box>
             </Tooltip>

             <Tooltip title="Logout">
                <IconButton 
                    onClick={() => signOut()}
                    sx={{ 
                        bgcolor: 'rgba(243, 139, 168, 0.1)', 
                        color: 'error.main',
                        '&:hover': { bgcolor: 'rgba(243, 139, 168, 0.2)' }
                    }}
                >
                    <Logout fontSize="small" />
                </IconButton>
             </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>
  );
}
