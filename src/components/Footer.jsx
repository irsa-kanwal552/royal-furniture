import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaPinterest } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="glass-card bg-gray-900 text-white mt-auto rounded-none border-x-0 border-b-0">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <h3 className="text-2xl font-serif font-bold mb-4">Royle Furniture</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Crafting elegance for your home since 1990. Timeless designs, modern comfort.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-lg font-medium mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/collections" className="hover:text-white transition-colors">Collections</Link></li>
                            <li><Link to="/custom" className="hover:text-white transition-colors">Custom Orders</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-medium mb-4">Contact</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li>123 Furniture Lane</li>
                            <li>Design District, NY 10012</li>
                            <li>+1 (555) 123-4567</li>
                            <li>hello@roylefurniture.com</li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-medium mb-4">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                                <FaFacebook />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                                <FaInstagram />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                                <FaTwitter />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                                <FaPinterest />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} Royle Furniture. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
