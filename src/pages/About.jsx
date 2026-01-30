import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const About = () => {
    const values = [
        { title: "Craftsmanship", desc: "Every piece is hand-carved by master artisans with decades of experience." },
        { title: "Sustainability", desc: "We source our wood from certified sustainable forests to protect our planet." },
        { title: "Longevity", desc: "Built to last generations, our furniture becomes a part of your family's history." }
    ];

    return (
        <div className="min-h-screen py-20 px-6">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
                    <motion.div
                        className="md:w-1/2"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1604578762246-41134e37f9cc?q=80&w=1000&auto=format&fit=crop"
                                alt="Craftsman working"
                                className="w-full h-auto object-cover"
                            />
                            <div className="absolute inset-0 bg-black/10"></div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="md:w-1/2"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Our Story</h1>
                        <h3 className="text-xl text-gray-600 mb-6 font-medium">Redefining elegance since 1990.</h3>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            At Royle Furniture, we believe that furniture is more than just functional objects; it is an expression of art and lifestyle.
                            Founded in a small workshop by visionary designer Arthur Royle, our brand has grown into a symbol of uncompromising quality and timeless elegance.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            We blend traditional woodworking techniques with modern aesthetics to create pieces that are not only beautiful but also enduring.
                        </p>
                        <Button variant="primary">Meet the Artisans</Button>
                    </motion.div>
                </div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {values.map((item, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default About;
