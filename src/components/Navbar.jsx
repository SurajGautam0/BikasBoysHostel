import React, { useState } from 'react';
import { Phone, Mail, MapPin, Calendar, Menu, X } from 'lucide-react';

const Navbar = ({ onOpenBooking }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="w-full relative z-50">
            {/* Top Bar */}
            <div className="bg-slate-900 text-slate-300 py-2.5 text-xs hidden md:block border-b border-slate-800">
                <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
                    <div className="flex gap-8">
                        <a href="tel:+9779849222452" className="flex items-center gap-2 hover:text-white transition-colors group">
                            <div className="p-1.5 rounded-full bg-slate-800 group-hover:bg-blue-600 transition-colors duration-300">
                                <Phone size={12} />
                            </div>
                            <span className="tracking-wide font-medium">+977 9849222452</span>
                        </a>
                        <a href="mailto:info@hostel.com" className="flex items-center gap-2 hover:text-white transition-colors group">
                            <div className="p-1.5 rounded-full bg-slate-800 group-hover:bg-blue-600 transition-colors duration-300">
                                <Mail size={12} />
                            </div>
                            <span className="tracking-wide font-medium">info@bikashhostel.com</span>
                        </a>
                    </div>
                    <div className="flex items-center gap-2 hover:text-white transition-colors group cursor-default">
                        <div className="p-1.5 rounded-full bg-slate-800 group-hover:bg-blue-600 transition-colors duration-300">
                            <MapPin size={12} />
                        </div>
                        <span className="tracking-wide font-medium">Bijuli Bazar, Kathmandu</span>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 transition-all duration-300">
                <div className="container mx-auto px-4 md:px-8 py-3 md:py-4">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <div className="flex items-center gap-3 group cursor-pointer">
                            <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-2.5 rounded-xl shadow-lg shadow-blue-600/20 transform group-hover:scale-105 transition-all duration-300">
                                <span className="font-bold text-xl font-serif">B</span>
                            </div>
                            <div className="flex flex-col">
                                <h1 className="font-extrabold text-2xl tracking-tight text-slate-900 leading-none group-hover:text-blue-700 transition-colors">BIKASH BOY</h1>
                                <div className="flex items-center gap-2">
                                    <span className="h-[1px] w-3 bg-blue-600/50"></span>
                                    <p className="text-[10px] text-blue-600 font-bold tracking-[0.25em] uppercase">HOSTEL</p>
                                </div>
                            </div>
                        </div>

                        {/* Desktop Links */}
                        <div className="hidden md:flex items-center gap-8 font-medium text-gray-600">
                            <a href="#" className="hover:text-blue-600 transition-colors py-2 relative group">
                                Home
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                            <a href="#facilities" className="hover:text-blue-600 transition-colors py-2 relative group">
                                Facilities
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                            <a href="#rooms" className="hover:text-blue-600 transition-colors py-2 relative group">
                                Rooms
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                            <a href="#gallery" className="hover:text-blue-600 transition-colors py-2 relative group">
                                Gallery
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                            <a href="#contact" className="hover:text-blue-600 transition-colors py-2 relative group">
                                Contact
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        </div>

                        {/* CTA Button */}
                        <div className="hidden md:block">
                            <button
                                onClick={onOpenBooking}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2 transform hover:-translate-y-0.5"
                            >
                                <Calendar size={18} />
                                Book Now
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden bg-white/98 backdrop-blur-xl border-t border-gray-100 absolute w-full shadow-2xl h-screen z-50 animate-slide-in">
                        <div className="flex flex-col p-6 gap-2">
                            <a href="#" onClick={() => setIsOpen(false)} className="flex items-center gap-4 text-gray-800 font-bold text-lg py-4 border-b border-gray-100 active:bg-blue-50 transition-colors px-2 rounded-lg">Home</a>
                            <a href="#facilities" onClick={() => setIsOpen(false)} className="flex items-center gap-4 text-gray-800 font-bold text-lg py-4 border-b border-gray-100 active:bg-blue-50 transition-colors px-2 rounded-lg">Facilities</a>
                            <a href="#rooms" onClick={() => setIsOpen(false)} className="flex items-center gap-4 text-gray-800 font-bold text-lg py-4 border-b border-gray-100 active:bg-blue-50 transition-colors px-2 rounded-lg">Rooms</a>
                            <a href="#contact" onClick={() => setIsOpen(false)} className="flex items-center gap-4 text-gray-800 font-bold text-lg py-4 border-b border-gray-100 active:bg-blue-50 transition-colors px-2 rounded-lg">Contact</a>
                            <button
                                onClick={() => {
                                    setIsOpen(false);
                                    onOpenBooking();
                                }}
                                className="bg-blue-600 text-white w-full py-4 rounded-xl font-bold text-lg mt-6 shadow-lg shadow-blue-600/30 active:scale-95 transition-transform"
                            >
                                Book a Visit Now
                            </button>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Navbar;
