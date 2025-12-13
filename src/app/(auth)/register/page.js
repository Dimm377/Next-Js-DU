"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from "next-auth/react";
import { Box, Card, Button, TextField, Typography, Alert, Link as MuiLink, InputAdornment, IconButton, Divider } from '@mui/material';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';


// Custom Google Logo Component
const GoogleLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.8055 10.0415H21V10H12V14H17.6515C16.827 16.3285 14.6115 18 12 18C8.6865 18 6 15.3135 6 12C6 8.6865 8.6865 6 12 6C13.5295 6 14.921 6.577 15.9805 7.5195L18.809 4.691C17.023 3.0265 14.634 2 12 2C6.4775 2 2 6.4775 2 12C2 17.5225 6.4775 22 12 22C17.5225 22 22 17.5225 22 12C22 11.3295 21.931 10.675 21.8055 10.0415Z" fill="#FFC107"/>
    <path d="M3.15295 7.3455L6.4385 9.755C7.3275 7.554 9.4805 6 12 6C13.5295 6 14.921 6.577 15.9805 7.5195L18.809 4.691C17.023 3.0265 14.634 2 12 2C8.1585 2 4.828 4.1685 3.15295 7.3455Z" fill="#FF3D00"/>
    <path d="M12 22C14.664 22 17.071 20.9495 18.851 19.2415L15.6865 16.7845C14.6595 17.5585 13.3895 18 12 18C9.3785 18 7.1555 16.31 6.3325 13.9655L3.1095 16.4575C4.8015 19.7435 8.1635 22 12 22Z" fill="#4CAF50"/>
    <path d="M21.8055 10.0415H21V10H12V14H17.6515C17.257 15.108 16.5725 16.0735 15.6865 16.785L18.851 19.242C20.672 17.5465 21.8125 15.0115 21.9705 12.195C21.9835 11.478 21.9255 10.7565 21.8055 10.0415Z" fill="#1976D2"/>
  </svg>
);

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('Mohon isi semua kolom');
      return;
    }
    
    try {
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
        });

        if (res.ok) {
            router.push('/login');
        } else {
            const data = await res.json();
            setError(data.message || 'Registration failed');
        }
    } catch (err) {
        setError('Something went wrong');
    }
  };

  const handleGoogleLogin = () => {
    signIn("google", { callbackUrl: "/" });
  };

  return (
    <Box component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        sx={{ width: '100%', maxWidth: 420 }}
    >
      <Card sx={{ 
          p: 4, 
          borderRadius: 4,
          border: 'none',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
      }}>
        <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Typography variant="h4" sx={{ 
                fontWeight: 700, 
                mb: 1,

                background: 'linear-gradient(45deg, #89b4fa, #74c7ec)',
                backgroundClip: 'text',
                textFillColor: 'transparent',
            }}>
              Gabung
            </Typography>
            <Typography variant="body1" color="text.secondary">
              gabung untuk akses lebih banyak fitur
            </Typography>
        </Box>

        {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>
        )}

        <Box component="form" onSubmit={handleRegister} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <TextField 
                label="Nama Lengkap" 
                variant="outlined" 
                fullWidth
                value={name}
                onChange={(e) => setName(e.target.value)}

                 sx={{
                    '& .MuiOutlinedInput-root': {
                        '&.Mui-focused fieldset': {
                            borderColor: '#89b4fa',
                        },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                        color: '#89b4fa',
                    }
                }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <PersonIcon sx={{ color: '#89b4fa' }} />
                        </InputAdornment>
                    ),
                }}
            />
            <TextField 
                label="Email" 
                variant="outlined" 
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}

                 sx={{
                    '& .MuiOutlinedInput-root': {
                        '&.Mui-focused fieldset': {
                            borderColor: '#89b4fa',
                        },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                        color: '#89b4fa',
                    }
                }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <EmailIcon sx={{ color: '#89b4fa' }} />
                        </InputAdornment>
                    ),
                }}
            />
            <TextField 
                label="Password" 
                type={showPassword ? 'text' : 'password'} 
                variant="outlined" 
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}

                 sx={{
                    '& .MuiOutlinedInput-root': {
                        '&.Mui-focused fieldset': {
                            borderColor: '#89b4fa',
                        },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                        color: '#89b4fa',
                    }
                }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <LockIcon sx={{ color: '#89b4fa' }} />
                        </InputAdornment>
                    ),
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                aria-label="toggle password visibility"
                                onClick={() => setShowPassword(!showPassword)}
                                edge="end"
                            >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                        </InputAdornment>
                    )
                }}
            />
            
            <Button 
                type="submit" 
                variant="contained" 
                size="large" 
                fullWidth
                sx={{ 
                    py: 1.5,
                    fontSize: '1rem',
                    background: '#89b4fa',
                    boxShadow: 'none',
                    '&:hover': {
                        background: '#74c7ec',
                        boxShadow: 'none',
                    }
                }}
            >
                Daftar
            </Button>

            <Divider sx={{ my: 1 }}>
                <Typography variant="caption" color="text.secondary">atau</Typography>
            </Divider>

            <Button 
                onClick={handleGoogleLogin}
                variant="outlined" 
                size="large" 
                fullWidth
                startIcon={<GoogleLogo />}
                sx={{ 
                    py: 1.5,
                    fontSize: '1rem',
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    color: 'text.primary',
                    boxShadow: 'none',
                    '&:hover': {
                        borderColor: 'rgba(255, 255, 255, 0.5)',
                        background: 'rgba(255, 255, 255, 0.05)',
                        boxShadow: 'none',
                    },
                    '&:focus': {
                        boxShadow: 'none',
                    },
                    textTransform: 'none',
                    fontWeight: 600
                }}
            >
                Lanjutkan dengan Google
            </Button>

            <Typography variant="body2" sx={{ textAlign: 'center', mt: 1 }}>
                sudah punya akun? {' '}
                <MuiLink component={Link} href="/login" sx={{ color: '#89b4fa', fontWeight: 600, textDecoration: 'none' }}>
                    login
                </MuiLink>
            </Typography>
        </Box>
      </Card>
    </Box>
  );
}
