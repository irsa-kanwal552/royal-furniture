import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 bg-[url('https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=2000&auto=format&fit=crop')] bg-fixed bg-cover bg-center bg-no-repeat relative">
            {/* Overlay for readability if background is too busy */}
            <div className="absolute inset-0 bg-white/80 z-0"></div>

            <div className="relative z-10 flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow pt-20">
                    {children}
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default Layout;
