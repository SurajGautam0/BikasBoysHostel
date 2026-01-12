import React, { useState, useEffect } from 'react';
import { ChevronRight, Star, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import roomImg from '../assets/hostel-room.png';
import kitchenImg from '../assets/hostel-kitchen.png';
import toiletImg from '../assets/hostel-toilet.png';

const images = [
    roomImg,
    kitchenImg,
    toiletImg
];

const Hero = ({ onOpenBooking }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 4000); // Change image every 4 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden bg-gradient-to-br from-white to-blue-50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content */}
                    <div className="w-full lg:w-1/2 space-y-8 animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            Now Accepting Bookings for 2026
                        </div>

                        <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-[1.15]">
                            Home Away From <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">
                                Home
                            </span>
                        </h1>

                        <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                            Experience the perfect blend of comfort, community, and convenience at Bikash Boy Hostel. Your premium student living space in the heart of Kathmandu.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={onOpenBooking}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-blue-600/30 transform hover:-translate-y-1"
                            >
                                Book a Tour
                                <ChevronRight size={20} />
                            </button>
                            <button className="bg-white border-2 border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-600 px-8 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-1">
                                View Rooms
                            </button>
                        </div>

                        <div className="pt-8 border-t border-gray-200 flex items-center gap-8">
                            <div className="flex items-center gap-2">
                                <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                                    <Star size={20} fill="currentColor" />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">4.9/5</p>
                                    <p className="text-xs text-gray-500">Student Rating</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="bg-green-100 p-2 rounded-full text-green-600">
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">24/7</p>
                                    <p className="text-xs text-gray-500">Security</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Image/Visual - Slideshow */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[300px] lg:h-[500px]">
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent z-10"></div>

                            <AnimatePresence initial={false}>
                                <motion.img
                                    key={currentImageIndex}
                                    src={images[currentImageIndex]}
                                    alt="Hostel Environment"
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 1.5, ease: "easeInOut" }}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            </AnimatePresence>

                            {/* Floating Card */}
                            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl z-20 shadow-lg border border-white/20">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h3 className="font-bold text-gray-900">Deluxe 2-Seater</h3>
                                    </div>
                                    <div className="bg-blue-600 text-white px-3 py-1 rounded text-sm font-medium">
                                        Available
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -z-10 top-10 -right-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
                        <div className="absolute -z-10 -bottom-10 -left-10 w-72 h-72 bg-purple-100 rounded-full blur-3xl opacity-50"></div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
