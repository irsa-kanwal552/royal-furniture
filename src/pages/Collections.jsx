import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';

const Collections = () => {
    const [filter, setFilter] = useState('All');

    const categories = ["All", "Chairs", "Tables", "Sofas", "Cabinets"];

    const products = [
        { id: 1, name: "Velvet Lounge Chair", category: "Chairs", price: "$450", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000" },
        { id: 2, name: "Oak Dining Table", category: "Tables", price: "$1,200", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1000" },
        { id: 3, name: "Chesterfield Sofa", category: "Sofas", price: "$2,100", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1000" },
        { id: 4, name: "Modern Cabinet", category: "Cabinets", price: "$980", image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=1000" },
        { id: 5, name: "Minimalist Chair", category: "Chairs", price: "$320", image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1000&auto=format&fit=crop" },
        { id: 6, name: "Glass Coffee Table", category: "Tables", price: "$650", image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=1000" },
    ];

    const filteredProducts = filter === 'All' ? products : products.filter(p => p.category === filter);

    return (
        <div className="min-h-screen py-20 px-6">
            <div className="container mx-auto">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Our Collections</h1>
                    <p className="text-gray-600">Curated specifically for the modern home.</p>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center mb-12 gap-4">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === cat
                                ? 'bg-gray-900 text-white shadow-lg'
                                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredProducts.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Card className="h-full flex flex-col group cursor-pointer bg-white/40">
                                    <div className="h-72 overflow-hidden relative rounded-t-2xl">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm">
                                            {item.category}
                                        </div>
                                    </div>
                                    <div className="p-6 flex-grow flex flex-col justify-between">
                                        <div>
                                            <h3 className="text-xl font-serif font-bold text-gray-900 mb-1">{item.name}</h3>
                                            <p className="text-lg text-gray-600 font-medium mb-4">{item.price}</p>
                                        </div>
                                        <Button variant="outline" className="w-full text-sm py-2">Add to Cart</Button>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default Collections;
