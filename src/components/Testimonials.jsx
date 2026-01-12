import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Sushil Karki",
        role: "B.Sc. CSIT Student",
        image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", // Replace with local image if needed
        text: "The environment at Bikash Boy Hostel is perfect for students. It's quiet, clean, and the internet is super fast. Highly recommended for anyone looking for a place to focus on studies."
    },
    {
        name: "Anjali Shrestha",
        role: "Management Student",
        image: "https://images.unsplash.com/photo-1594751543129-6701ad444259?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", // Replace with local image if needed
        text: "I feel very safe here. The 24/7 security and friendly staff make it feel like a home away from home. The food is also surprisingly good and hygienic."
    },
    {
        name: "Ramesh Gurung",
        role: "Engineering Student",
        image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", // Replace with local image if needed
        text: "The best part is the community. I've made great friends here. The facilities like hot water and power backup are life-savers during winter and load shedding."
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">Testimonials</span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">What Our Students Say</h2>
                    <p className="text-gray-600 text-lg">
                        Don't just take our word for it. Here's what students living at Bikash Boy Hostel have to say about their experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-2">
                            <div className="mb-6 flex justify-between items-start">
                                <div className="flex text-yellow-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={16} fill="currentColor" />
                                    ))}
                                </div>
                                <Quote size={24} className="text-blue-100 group-hover:text-blue-500 transition-colors duration-300" />
                            </div>

                            <p className="text-gray-600 mb-8 flex-grow leading-relaxed italic">
                                "{testimonial.text}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-blue-100 shrink-0">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                    <p className="text-sm text-blue-600 font-medium">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
