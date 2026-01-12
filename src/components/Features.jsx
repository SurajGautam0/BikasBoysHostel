import React from 'react';
import { Wifi, Utensils, Shield, BookOpen, Zap, Droplets, Monitor, Coffee } from 'lucide-react';

const facilities = [
    {
        icon: <Wifi size={24} />,
        title: "High-Speed WiFi",
        description: "Fiber internet connection dedicated to every floor for seamless study and entertainment."
    },
    {
        icon: <Utensils size={24} />,
        title: "Hygienic Food",
        description: "Nutritious and delicious meals served 4 times a day with a changing weekly menu."
    },
    {
        icon: <Shield size={24} />,
        title: "24/7 Security",
        description: "CCTV surveillance and round-the-clock security personnel for your safety."
    },
    {
        icon: <BookOpen size={24} />,
        title: "Study Hall",
        description: "Quiet and spacious study lounge equipped with comfortable seating and lighting."
    },
    {
        icon: <Zap size={24} />,
        title: "Power Backup",
        description: "Uninterrupted power supply ensuring your daily activities are never halted."
    },
    {
        icon: <Droplets size={24} />,
        title: "Hot & Cold Water",
        description: "24-hour running hot and cold water supply for your convenience."
    },
    {
        icon: <Monitor size={24} />,
        title: "Entertainment",
        description: "Common room with TV and indoor games for relaxation and socializing."
    },
    {
        icon: <Coffee size={24} />,
        title: "Laundry Service",
        description: "Professional laundry services available to save your valuable time."
    }
];

const Features = () => {
    return (
        <section id="facilities" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">First-Class Facilities</h2>
                    <p className="text-gray-600">
                        We provide everything you need to feel comfortable, stay focused, and enjoy your student life to the fullest.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {facilities.map((feature, index) => (
                        <div key={index} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
                            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
