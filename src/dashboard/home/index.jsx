import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AllPostmain from './sub-component/AllPostmain';
import { toast } from 'react-toastify';
import { jwtDecode } from 'jwt-decode';

const Index = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Function to handle token from URL
  const handleTokenFromURL = () => {
    const queryParams = new URLSearchParams(location.search);
    const token = queryParams.get('token');
    const userId = queryParams.get('userId');
    const role = queryParams.get('role');

    if (token && userId) {
      try {
        // Verify token is valid
        const decoded = jwtDecode(token);
        
        // Save to localStorage
        localStorage.setItem('UserToken', token);
        if (userId) localStorage.setItem('UserId', userId);
        if (role) localStorage.setItem('userRole', role);

        // Clean URL after saving token
        window.history.replaceState({}, document.title, location.pathname);
        
        toast.success('Logged in successfully!');
        
        // Force page reload after successful login
        window.location.reload();
      } catch (error) {
        toast.error('Invalid token. Please login again.');
        localStorage.removeItem('UserToken');
        navigate('/login');
      }
    }
  };

  useEffect(() => {
    handleTokenFromURL();
  }, [location]);

  return <AllPostmain />;
};

export default Index;