import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hoverEffect = true, ...props }) => {
    const hoverAnimation = hoverEffect ? {
        whileHover: { y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" },
        transition: { type: "spring", stiffness: 300 }
    } : {};

    return (
        <motion.div
            className={`glass-card rounded-2xl overflow-hidden ${className}`}
            {...hoverAnimation}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
