import React from 'react';
import { FaCarAlt, FaTags, FaRegClock, FaHeadset } from 'react-icons/fa';

const features = [
    {
        icon: <FaCarAlt className="text-4xl text-primary" />,
        title: 'Wide Variety of Cars',
        description: 'From budget-friendly options to luxury vehicles.',
    },
    {
        icon: <FaTags className="text-4xl text-primary" />,
        title: 'Affordable Prices',
        description: 'Competitive daily rates you can count on.',
    },
    {
        icon: <FaRegClock className="text-4xl text-primary" />,
        title: 'Easy Booking Process',
        description: 'Seamlessly book your ride in just a few clicks.',
    },
    {
        icon: <FaHeadset className="text-4xl text-primary" />,
        title: '24/7 Customer Support',
        description: 'Round-the-clock assistance for all your queries.',
    },
];

const WhyChooseUs = () => {
    return (
        <section className="py-16 bg-base-100">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-10">Why Choose Us?</h2>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="p-6 bg-base-200 rounded-lg shadow hover:shadow-lg transition duration-300"
                        >
                            <div className="mb-4 flex justify-center">{feature.icon}</div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-sm text-gray-500">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
