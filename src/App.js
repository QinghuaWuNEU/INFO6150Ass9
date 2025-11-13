// src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom'; 
import Navbar from './components/Navbar/Navbar'; 
import Home from './pages/Home/Home'; 
import About from './pages/About'; 
import JobListings from './pages/JobListings/JobListings'; 
import Contact from './pages/Contact'; 
import CompanyShowcase from './pages/CompanyShowcase/CompanyShowcase'; 
import Login from './pages/Auth/Login'; 

// 状态管理：这里使用一个简单的Context/State来模拟用户认证状态
const useAuth = () => {
    // 实际项目中，你会从Context或Redux/Zustand获取
    const [isAuthenticated, setIsAuthenticated] = React.useState(
        localStorage.getItem('userToken') ? true : false
    );
    return { isAuthenticated, setIsAuthenticated };
};

// 路由保护组件
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();
    // 只有登录后才能访问的页面，未登录则重定向到登录页 [cite: 8]
    return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
    return (
        <Router>
            {/* 导航栏应该在路由外部，以便在所有页面上显示 (除登录页外) */}
            <Routes>
                {/* 登录页不需要导航栏 */}
                <Route path="/login" element={<Login />} />
                
                {/* 包含导航栏的布局路由 */}
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    
                    {/* 这些页面需要在用户登录后才能查看 (或者仅对Job Listings和Showcase保护) */}
                    <Route path="/jobs" element={
                         // 示例：保护Job Listings页面
                        <ProtectedRoute> 
                            <JobListings />
                        </ProtectedRoute>
                    } />
                    <Route path="/companies" element={
                        // 示例：保护Company Showcase页面
                        <ProtectedRoute> 
                            <CompanyShowcase />
                        </ProtectedRoute>
                    } />
                </Route>

                {/* 兜底路由 */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Router>
    );
}

// 简单的布局组件，用于在非登录页面显示导航栏
const MainLayout = () => (
    <>
        <Navbar />
        <main style={{ padding: '20px' }}>
            <Outlet /> {/* Outlet 是 react-router-dom v6 用于嵌套路由的内容占位符 */}
        </main>
    </>
);


export default App;