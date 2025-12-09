import React from 'react';
import Login from './LogIn';
import Navbar from '@/components/shared/Navbar/Navbar';
import Footer from '@/components/shared/Footer/Footer';

const LogInHome = () => {
    return (
        <div>
            <Navbar />
            <Login />
            <Footer />
        </div>
    );
};

export default LogInHome;