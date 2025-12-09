import Navbar from '@/components/shared/Navbar/Navbar';
import React from 'react';
import Register from './Register';
import Footer from '@/components/shared/Footer/Footer';

const RegisterHome = () => {
    return (
        <div>
            <Navbar />
            <Register />
            <Footer />
        </div>
    );
};

export default RegisterHome;