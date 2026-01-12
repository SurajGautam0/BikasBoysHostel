import React from 'react';
import { X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BookingModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const data = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            phone: formData.get('phone'),
            roomType: formData.get('roomType'),
            message: formData.get('message'),
        };

        // 1. Send to Email (guragainkamal25@gmail.com)
        const sendToEmail = async () => {
            try {
                await fetch("https://formsubmit.co/ajax/guragainkamal25@gmail.com", {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: `${data.firstName} ${data.lastName}`,
                        phone: data.phone,
                        room: data.roomType,
                        message: data.message,
                        _subject: "New Hostel Booking Request!"
                    })
                });
                console.log("Email sent successfully!");
            } catch (error) {
                console.error("Email sending failed:", error);
            }
        };

        // 2. Send to WhatsApp (CallMeBot)
        const sendToWhatsApp = async () => {
            // --- WhatsApp Integration Configuration ---
            const PHONE_NUMBER = '9779849222452';
            const API_KEY = 'YOUR_API_KEY_HERE';           // Get this from the bot

            const text = `*New Booking Request* 🏨%0A%0A` +
                `*Name:* ${data.firstName} ${data.lastName}%0A` +
                `*Phone:* ${data.phone}%0A` +
                `*Room:* ${data.roomType}%0A` +
                `*Message:* ${data.message || 'N/A'}`;

            const url = `https://api.callmebot.com/whatsapp.php?phone=${PHONE_NUMBER}&text=${text}&apikey=${API_KEY}`;

            try {
                await fetch(url, { mode: 'no-cors' });
                console.log("WhatsApp message sent!");
            } catch (error) {
                console.error("WhatsApp sending failed:", error);
            }
        };

        // Execute both in parallel
        await Promise.all([sendToEmail(), sendToWhatsApp()]);

        alert("Thank you! Your booking request has been sent.");
        onClose();
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />

                {/* Modal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
                >
                    {/* Header */}
                    <div className="bg-blue-600 p-6 text-white flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl font-bold">Book Your Stay</h2>
                            <p className="text-blue-100 mt-1">Fill out the form below to reserve your spot.</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">First Name</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                    placeholder="John"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                    placeholder="Doe"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                placeholder="+977 9800000000"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Room Preference</label>
                            <select
                                name="roomType"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                            >
                                <option value="single">Single Seater</option>
                                <option value="double">Double Seater</option>
                                <option value="triple">Triple Seater</option>
                                <option value="four">Four Seater</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Message (Optional)</label>
                            <textarea
                                name="message"
                                rows="3"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                                placeholder="Any special requests or questions?"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 mt-4"
                        >
                            <Send size={18} />
                            Submit Booking Request
                        </button>

                        <p className="text-xs text-center text-gray-500 mt-4">
                            By submitting, you agree to our terms and conditions. We will contact you to confirm availability.
                        </p>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default BookingModal;
