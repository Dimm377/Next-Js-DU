"use client";

import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import HomeIcon from '@mui/icons-material/Home';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';

import { useRouter, usePathname } from 'next/navigation';
import { useTheme } from '@mui/material/styles';
import { Typography, LinearProgress } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const drawerWidth = 260;

function ProgressWidget() {
  const [stats, setStats] = React.useState({ total: 0, completed: 0 });
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/todos');
        if (res.ok) {
          const todos = await res.json();
          const total = todos.length;
          const completed = todos.filter(t => t.completed).length;
          setStats({ total, completed });
        }
      } catch (err) {
        console.error('Failed to fetch stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const progress = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  return (
    <Box sx={{ 
      p: 2, 
      bgcolor: 'rgba(30,30,46,0.3)', 
      borderRadius: 4,
      border: '1px solid rgba(137, 180, 250, 0.1)',
      mb: 2
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
        <TrendingUpIcon sx={{ color: 'primary.main', fontSize: 20 }} />
        <Typography variant="subtitle2" fontWeight="bold" sx={{ color: 'text.primary' }}>
          Progress Hari Ini
        </Typography>
      </Box>
      
      <Box sx={{ mb: 1 }}>
        <LinearProgress 
          variant="determinate" 
          value={progress}
          sx={{
            height: 8,
            borderRadius: 4,
            bgcolor: 'rgba(137, 180, 250, 0.1)',
            '& .MuiLinearProgress-bar': {
              borderRadius: 4,
              background: progress === 100 
                ? 'linear-gradient(90deg, #a6e3a1, #94e2d5)' 
                : 'linear-gradient(90deg, #89b4fa, #74c7ec)',
            }
          }}
        />
      </Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {stats.completed} dari {stats.total} selesai
        </Typography>
        <Typography variant="caption" sx={{ 
          color: progress === 100 ? 'success.main' : 'primary.main',
          fontWeight: 700 
        }}>
          {progress}%
        </Typography>
      </Box>
    </Box>
  );
}

function MiniCalendar() {
  const [date, setDate] = React.useState(new Date());
  
  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const monthName = date.toLocaleString('default', { month: 'long' });
  const year = date.getFullYear();

  return (
    <Box sx={{ 
        p: 2, 
        bgcolor: 'rgba(30,30,46,0.3)', 
        borderRadius: 4,
        border: '1px solid rgba(137, 180, 250, 0.1)',
        mt: 'auto',
        width: '100%'
    }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2, alignItems: 'center', width: '100%' }}>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ color: 'text.primary' }}>
                {monthName} {year}
            </Typography>
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.5, textAlign: 'center' }}>
            {days.map(day => (
                <Typography key={day} variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.7rem', py: 0.5 }}>
                    {day}
                </Typography>
            ))}
            {Array.from({ length: firstDay }).map((_, i) => (
                 <Box key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
                const dayNum = i + 1;
                const isToday = dayNum === new Date().getDate() && date.getMonth() === new Date().getMonth();
                return (
                    <Box key={dayNum} sx={{ 
                        width: '100%', 
                        aspectRatio: '1/1',
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        borderRadius: '50%',
                        bgcolor: isToday ? 'primary.main' : 'transparent',
                        color: isToday ? 'white' : 'text.primary',
                        fontSize: '0.75rem',
                        fontWeight: isToday ? 'bold' : 'normal',
                        cursor: 'default',
                        transition: 'all 0.2s',
                        '&:hover': {
                             bgcolor: isToday ? 'primary.dark' : 'rgba(255,255,255,0.05)'
                        }
                    }}>
                        {dayNum}
                    </Box>
                )
            })}
        </Box>
    </Box>
  );
}

export default function Sidebar({ mobileOpen, handleDrawerToggle }) {
  const router = useRouter();
  const pathname = usePathname();
  const theme = useTheme();



  const drawer = (
    <Box sx={{ 
        height: '100%', 
        display: 'flex',
        flexDirection: 'column',

        background: 'rgba(30, 30, 46, 0.8)',
        backdropFilter: 'blur(12px)',
    }}>
      <Box sx={{ p: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5 }}>
          <FormatListBulletedIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.02em' }}>To Do App</Typography>
      </Box>
      <List sx={{ px: 2, flexGrow: 1 }}>
        {[
          { text: 'Dashboard', icon: <HomeIcon />, path: '/' },
        ].map((item, index) => {
            const isActive = pathname === item.path;
            
            return (
                <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
                    <ListItemButton 
                        onClick={() => router.push(item.path)}
                        sx={{ 
                            borderRadius: 3,
                            bgcolor: isActive ? 'rgba(137, 180, 250, 0.15)' : 'transparent',
                            color: isActive ? 'primary.main' : 'text.secondary',
                            '&:hover': {
                                bgcolor: 'rgba(137, 180, 250, 0.08)',
                                color: 'primary.main',
                            }
                        }}
                    >
                    <ListItemIcon sx={{ 
                        color: isActive ? 'primary.main' : 'text.secondary',
                        minWidth: 40
                    }}>
                        {item.icon}
                    </ListItemIcon>
                    <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: isActive ? 600 : 400 }} />
                    </ListItemButton>
                </ListItem>
            );
        })}
      </List>
      <Box sx={{ p: 2 }}>
        <MiniCalendar />
      </Box>

    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      aria-label="mailbox folders"
    >
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, 
        }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 'none', bgcolor: 'transparent' },
        }}
      >
        {drawer}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: 'none', bgcolor: 'transparent' },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
}
