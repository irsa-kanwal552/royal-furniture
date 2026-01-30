import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const CustomFurniture = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        type: 'Table',
        description: '',
        image: null
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({
            ...formData,
            [name]: files ? files[0] : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Handle submission logic
        alert("Thank you! We will contact you shortly about your custom piece.");
    };

    return (
        <div className="min-h-screen py-20 px-6">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row gap-16 items-start">

                    <motion.div
                        className="lg:w-1/2"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Create Your Masterpiece</h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Can't find exactly what you're looking for? Collaborate with our artisans to design a bespoke piece that fits your space and style perfectly.
                        </p>

                        <div className="bg-white/50 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-lg mb-8">
                            <h3 className="text-xl font-bold mb-4">How it works</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <span className="bg-gray-900 text-white w-8 h-8 rounded-full flex items-center justify-center mr-4 flex-shrink-0">1</span>
                                    <span><strong>Describe your vision:</strong> Tell us what you need, from dimensions to materials.</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="bg-gray-900 text-white w-8 h-8 rounded-full flex items-center justify-center mr-4 flex-shrink-0">2</span>
                                    <span><strong>Consultation:</strong> Our design team will review your request and schedule a consultation.</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="bg-gray-900 text-white w-8 h-8 rounded-full flex items-center justify-center mr-4 flex-shrink-0">3</span>
                                    <span><strong>Creation:</strong> Once approved, our master craftsmen bring your design to life.</span>
                                </li>
                            </ul>
                        </div>
                    </motion.div>

                    <motion.div
                        className="lg:w-1/2 w-full"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 rounded-3xl">
                            <h2 className="text-2xl font-serif font-bold mb-6">Custom Request Form</h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">Name</label>
                                    <input
                                        className="w-full px-4 py-3 rounded-lg bg-white/50 border border-gray-200 focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300"
                                        id="name"
                                        name="name"
                                        type="text"
                                        placeholder="Your Name"
                                        required
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email</label>
                                    <input
                                        className="w-full px-4 py-3 rounded-lg bg-white/50 border border-gray-200 focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300"
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="your@email.com"
                                        required
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="type">Furniture Type</label>
                                    <select
                                        className="w-full px-4 py-3 rounded-lg bg-white/50 border border-gray-200 focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300"
                                        id="type"
                                        name="type"
                                        onChange={handleChange}
                                    >
                                        <option>Table</option>
                                        <option>Chair</option>
                                        <option>Sofa</option>
                                        <option>Cabinet</option>
                                        <option>Bed</option>
                                        <option>Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">Description & Dimensions</label>
                                    <textarea
                                        className="w-full px-4 py-3 rounded-lg bg-white/50 border border-gray-200 focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300 min-h-[120px]"
                                        id="description"
                                        name="description"
                                        placeholder="Describe specific details, materials, and approximate dimensions..."
                                        required
                                        onChange={handleChange}
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="image">Upload Inspiration (Optional)</label>
                                    <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-900 transition-colors">
                                        <input
                                            type="file"
                                            id="image"
                                            name="image"
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            onChange={handleChange}
                                            accept="image/*"
                                        />
                                        <p className="text-gray-500">Drag & drop or click to upload</p>
                                        {formData.image && <p className="mt-2 text-sm text-gray-900 font-medium">{formData.image.name}</p>}
                                    </div>
                                </div>

                                <Button variant="primary" className="w-full mt-4">Submit Request</Button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default CustomFurniture;
