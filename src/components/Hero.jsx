import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

const Hero = () => {
    return (
        <div className="relative h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Background with Parallax effect could go here, or just static */}
            <div
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=2000&auto=format&fit=crop')",
                }}
            >
                <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center text-white">
                <motion.h1
                    className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight text-shadow"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Elevate Your Living Space
                </motion.h1>

                <motion.p
                    className="text-xl md:text-2xl font-light mb-10 max-w-2xl mx-auto text-gray-100"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Discover timeless handcrafted furniture designed for modern elegance and comfort.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <Button variant="white" className="mr-4">Shop Collections</Button>
                    <Button variant="glass">Custom Orders</Button>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
