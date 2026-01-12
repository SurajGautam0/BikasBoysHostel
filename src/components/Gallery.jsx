import React from 'react';
import roomImg from '../assets/hostel-room.png';
import kitchenImg from '../assets/hostel-kitchen.png';
import toiletImg from '../assets/hostel-toilet.png';

const Gallery = () => {
    const images = [
        {
            src: roomImg,
            alt: 'Comfortable Hostel Room',
            title: 'Modern Bedroom',
            description: 'Spacious and well-lit rooms designed for comfort and study.'
        },
        {
            src: kitchenImg,
            alt: 'Modern Kitchen',
            title: 'Hygienic Kitchen',
            description: 'Fully equipped communal kitchen for healthy meal preparation.'
        },
        {
            src: toiletImg,
            alt: 'Clean Facilities',
            title: 'Sanitary Washrooms',
            description: 'Spotless modern bathroom facilities with 24/7 water supply.'
        }
    ];

    return (
        <section id="gallery" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Gallery</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Take a look at our premium facilities designed to provide you with a comfortable and homelike environment.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {images.map((image, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-2xl shadow-lg bg-white hover:shadow-xl transition-all duration-300"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                    <div className="p-6">
                                        <p className="text-white font-semibold text-lg">{image.title}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{image.title}</h3>
                                <p className="text-gray-600">{image.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
