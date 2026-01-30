import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message sent! We will get back to you shortly.");
    };

    return (
        <div className="min-h-screen py-20 px-6">
            <div className="container mx-auto">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Get in Touch</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        We'd love to hear from you. Whether you have a question about our collections, need custom design advice, or anything else, our team is ready to answer all your questions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8"
                    >
                        <div className="bg-white/60 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-white/50 flex items-start space-x-6 hover:shadow-md transition-shadow">
                            <div className="bg-gray-900 p-4 rounded-full text-white">
                                <FaPhone size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Phone</h3>
                                <p className="text-gray-600">Mon-Fri from 9am to 6pm.</p>
                                <p className="text-gray-900 font-medium mt-1">+1 (555) 123-4567</p>
                            </div>
                        </div>

                        <div className="bg-white/60 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-white/50 flex items-start space-x-6 hover:shadow-md transition-shadow">
                            <div className="bg-gray-900 p-4 rounded-full text-white">
                                <FaEnvelope size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Email</h3>
                                <p className="text-gray-600">Our friendly team is here to help.</p>
                                <p className="text-gray-900 font-medium mt-1">hello@roylefurniture.com</p>
                            </div>
                        </div>

                        <div className="bg-white/60 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-white/50 flex items-start space-x-6 hover:shadow-md transition-shadow">
                            <div className="bg-gray-900 p-4 rounded-full text-white">
                                <FaMapMarkerAlt size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Showroom</h3>
                                <p className="text-gray-600">Come visit our friendly office.</p>
                                <p className="text-gray-900 font-medium mt-1">123 Furniture Lane, Design District<br />New York, NY 10012</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 rounded-3xl h-full">
                            <h2 className="text-2xl font-serif font-bold mb-6">Send us a message</h2>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Name</label>
                                    <input
                                        className="w-full px-4 py-3 rounded-lg bg-white/50 border border-gray-200 focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300"
                                        type="text"
                                        name="name"
                                        placeholder="John Doe"
                                        required
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                                    <input
                                        className="w-full px-4 py-3 rounded-lg bg-white/50 border border-gray-200 focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300"
                                        type="email"
                                        name="email"
                                        placeholder="john@example.com"
                                        required
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Message</label>
                                    <textarea
                                        className="w-full px-4 py-3 rounded-lg bg-white/50 border border-gray-200 focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300 h-40"
                                        name="message"
                                        placeholder="How can we help you?"
                                        required
                                        onChange={handleChange}
                                    ></textarea>
                                </div>
                                <Button variant="primary" className="w-full">Send Message</Button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
