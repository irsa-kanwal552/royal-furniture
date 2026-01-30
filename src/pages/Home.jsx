import React from 'react';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Button from '../components/Button';
import { motion } from 'framer-motion';
import { FaTruck, FaMedal, FaHeadset, FaStar } from 'react-icons/fa';

const Home = () => {
    const featuredItems = [
        {
            id: 1,
            name: "The Velvet Lounge",
            price: "$1,299",
            image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1000&auto=format&fit=crop",
            desc: "Luxurious deep-seated velvet sofa."
        },
        {
            id: 2,
            name: "Oak Minimalist Table",
            price: "$899",
            image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=1000&auto=format&fit=crop",
            desc: "Solid oak dining table with clean lines."
        },
        {
            id: 3,
            name: "Modern Armchair",
            price: "$599",
            image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1000&auto=format&fit=crop",
            desc: "Ergonomic design meets modern aesthetics."
        }
    ];

    const testimonials = [
        { id: 1, name: "Sarah J.", text: "Absolutely in love with my new sofa. The quality is unmatched and the delivery was seamless.", role: "Interior Designer" },
        { id: 2, name: "Michael C.", text: "Royle Furniture transformed my living room. The craftsmanship is evident in every detail.", role: "Architect" },
        { id: 3, name: "Emma W.", text: "Excellent customer service and beautiful pieces. Highly recommend for anyone looking for luxury furniture.", role: "Homeowner" }
    ];

    return (
        <div>
            <Hero />

            {/* Featured Collections */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Featured Collections</h2>
                        <p className="text-gray-600 max-w-xl mx-auto">
                            Handpicked favorites from our master craftsmen. Each piece tells a story of quality and dedication.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {featuredItems.map((item) => (
                            <Card key={item.id} className="group cursor-pointer">
                                <div className="h-64 overflow-hidden relative">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <Button variant="white" className="scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">View Details</Button>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex justify-between items-end mb-2">
                                        <h3 className="text-xl font-serif font-semibold text-gray-900">{item.name}</h3>
                                        <span className="text-lg font-medium text-gray-700">{item.price}</span>
                                    </div>
                                    <p className="text-sm text-gray-500">{item.desc}</p>
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Button variant="outline">View All Collections</Button>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-gray-100">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Why Choose Us</h2>
                        <p className="text-gray-600">We are dedicated to providing the best experience.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div
                            className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="bg-gray-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
                                <FaMedal />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
                            <p className="text-gray-600">We use only the finest materials, sourced sustainably and crafted with precision.</p>
                        </motion.div>

                        <motion.div
                            className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="bg-gray-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
                                <FaTruck />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Fast & Free Shipping</h3>
                            <p className="text-gray-600">Enjoy free shipping on all orders over $500. Fast, reliable, and secure.</p>
                        </motion.div>

                        <motion.div
                            className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="bg-gray-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
                                <FaHeadset />
                            </div>
                            <h3 className="text-xl font-bold mb-3">24/7 Support</h3>
                            <p className="text-gray-600">Our dedicated support team is always here to assist you with any questions.</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-serif font-bold text-gray-900 mb-12 text-center">What Our Clients Say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={t.id}
                                className="glass-card p-8 rounded-2xl"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="flex text-yellow-500 mb-4">
                                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                                </div>
                                <p className="text-gray-600 italic mb-6">"{t.text}"</p>
                                <div>
                                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                                    <span className="text-sm text-gray-500">{t.role}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-serif font-bold mb-4">Join Our Newsletter</h2>
                        <p className="text-gray-300 max-w-2xl mx-auto mb-8">
                            Subscribe to receive updates on new arrivals, special offers, and interior design tips.
                        </p>
                        <form className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-grow px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:bg-white/20 focus:border-white transition-all"
                            />
                            <Button variant="white" className="md:w-auto">Subscribe</Button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
