// src/components/Navbar/Navbar.js

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

function Navbar() {
    const navigate = useNavigate();
    
    // 任务要求中包含注销功能 [cite: 11]
    const handleLogout = () => {
        // 移除存储的 Token 或会话凭证 
        localStorage.removeItem('userToken');
        
        // 重定向到登录页
        navigate('/login', { replace: true });
        
        // 刷新页面，确保App.js中的认证状态更新
        window.location.reload(); 
    };

    // 检查用户是否登录（简化判断，依赖于 localStorage 中是否有 token）
    const isAuthenticated = localStorage.getItem('userToken');

    return (
        // Material UI AppBar (导航栏) [cite: 39]
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                        Job Portal
                    </Link>
                </Typography>
                
                {/* 导航链接 [cite: 14, 15, 16, 18, 19] */}
                <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                    <Button color="inherit" component={Link} to="/">Home</Button>
                    <Button color="inherit" component={Link} to="/about">About</Button>
                    <Button color="inherit" component={Link} to="/jobs">Job Listings</Button>
                    <Button color="inherit" component={Link} to="/companies">Company Showcase</Button>
                    <Button color="inherit" component={Link} to="/contact">Contact</Button>
                </Box>

                {/* 登录/注销按钮 */}
                {isAuthenticated ? (
                    // Material UI Button [cite: 41]
                    <Button color="inherit" onClick={handleLogout}>Logout</Button>
                ) : (
                    <Button color="inherit" component={Link} to="/login">Login</Button>
                )}
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;