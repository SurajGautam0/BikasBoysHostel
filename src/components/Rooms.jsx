import React from 'react';
import { Check } from 'lucide-react';

const rooms = [
    {
        title: "Single Seater",
        price: "15,500/mo",
        features: ["Private Room", "Attached Bathroom", "Personal Cupboard", "Study Table & Chair", "High Speed WiFi"],
        recommended: false
    },
    {
        title: "Double Seater",
        price: "13,000/mo",
        features: ["Attached Bathroom", "Personal Cupboard", "Study Table & Chair", "High Speed WiFi", "24/7 Hot Water"],
        recommended: true
    },
    {
        title: "Triple Seater and Four Seater",
        price: "11,500/mo",
        features: ["Shared Bathroom", "Personal Cupboard", "Study Table & Chair", "High Speed WiFi", "Weekly Cleaning"],
        recommended: false
    },
    // {
    //     title: "Four Seater",
    //     price: "11,500/mo",
    //     features: ["Shared Bathroom", "Personal Locker", "Common Study Area", "High Speed WiFi", "Budget Friendly"],
    //     recommended: false
    // }
];

const Rooms = ({ onOpenBooking }) => {
    return (
        <section id="rooms" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Choose Your Room</h2>
                    <p className="text-gray-600">
                        Clean, spacious, and well-ventilated rooms designed for students. Choose the one that fits your budget and preference.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {rooms.map((room, index) => (
                        <div key={index} className={`rounded-2xl p-8 border ${room.recommended ? 'border-blue-500 shadow-xl relative' : 'border-gray-100 shadow-lg'} bg-white hover:-translate-y-2 transition-transform duration-300`}>
                            {room.recommended && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                    Most Popular
                                </div>
                            )}
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{room.title}</h3>
                            <div className="text-3xl font-bold text-blue-600 mb-6">
                                <span className="text-base font-normal text-gray-500">Rs.</span>
                                {room.price}
                            </div>

                            <ul className="space-y-4 mb-8">
                                {room.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-600 text-sm">
                                        <div className="bg-green-100 rounded-full p-1 text-green-600 shrink-0">
                                            <Check size={12} />
                                        </div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={onOpenBooking}
                                className={`w-full py-3 rounded-xl font-bold transition-colors ${room.recommended ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                            >
                                Book This Room
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Rooms;
