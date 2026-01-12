import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Heart, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative bg-[#1e293b] bg-gradient-to-b from-[#1e3a8a] to-[#0f172a] text-slate-300 pt-16 pb-8 overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600"></div>
            <div className="absolute -top-[500px] -right-[500px] w-[1000px] h-[1000px] bg-blue-900/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">

                    {/* Brand Section */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-blue-600 text-white p-2 rounded-lg">
                                <span className="font-bold text-xl font-serif">B</span>
                            </div>
                            <h2 className="text-2xl font-bold text-white tracking-tight">Bikash Boy <span className="text-blue-500 font-light">Hostel</span></h2>
                        </div>
                        <p className="text-slate-400 leading-relaxed text-sm pr-6">
                            Redefining student living in Kathmandu with premium amenities, a vibrant community, and a focus on academic excellence since 2015.
                        </p>

                        <div className="flex gap-4 pt-2">
                            {[
                                { icon: <Facebook size={18} />, bg: "hover:bg-[#1877F2]", href: "#" },
                                { icon: <Instagram size={18} />, bg: "hover:bg-[#E4405F]", href: "#" },
                                { icon: <Twitter size={18} />, bg: "hover:bg-[#1DA1F2]", href: "#" },
                                { icon: <Linkedin size={18} />, bg: "hover:bg-[#0A66C2]", href: "#" }
                            ].map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className={`w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 transform hover:-translate-y-1 ${social.bg}`}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Access */}
                    <div className="lg:col-span-2">
                        <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
                            Quick Links
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                        </h3>
                        <ul className="space-y-3 text-sm">
                            {['Home', 'Facilities', 'Gallery', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase().replace(' ', '')}`} className="flex items-center gap-2 hover:text-blue-400 transition-colors group">
                                        <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-3">
                        <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
                            Contact Us
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                        </h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <div className="p-2 bg-slate-800 rounded-lg text-blue-400 mt-1">
                                    <MapPin size={16} />
                                </div>
                                <span className="text-slate-400">Bijuli Bazar, Kathmandu<br />(Near Main Bridge), Nepal</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="p-2 bg-slate-800 rounded-lg text-blue-400">
                                    <Phone size={16} />
                                </div>
                                <span className="text-slate-400">+977 9849222452</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="p-2 bg-slate-800 rounded-lg text-blue-400">
                                    <Mail size={16} />
                                </div>
                                <span className="text-slate-400">info@bikashhostel.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="lg:col-span-3">
                        <div className="bg-slate-800/50 p-5 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
                            <h3 className="text-white font-bold text-lg mb-2">Subscribe</h3>
                            <p className="text-xs text-slate-400 mb-4">Stay updated with our latest news and offers.</p>
                            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="email"
                                    placeholder="Enter address"
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                />
                                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all shadow-lg hover:shadow-blue-600/25 text-sm">
                                    Subscribe Now
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <p>© 2025 Bikash Boy Hostel. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
                        <span className="flex items-center gap-1">
                            Made with <Heart size={12} className="text-rose-500 fill-rose-500" /> in Nepal
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
