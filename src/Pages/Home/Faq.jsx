import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import faqImg from '../../assets/faqImg.png';
import { motion } from 'framer-motion';

const faqs = [
    {
        question: 'What Do I Need To Rent A Car?',
        answer:
            'Explore our diverse selection of high-end vehicles, choose your preferred pickup and return dates, and select a location that best fits your needs.',
    },
    {
        question: 'How Old Do I Need To Be To Rent A Car?',
        answer:
            'You must be at least 21 years old to rent most cars. Some premium vehicles may require renters to be 25 or older.',
    },
    {
        question: 'Can I Rent A Car With A Debit Card?',
        answer:
            'Yes, we accept major debit cards. However, a credit check and additional ID may be required in some cases.',
    },
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleIndex = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false }}
            className="bg-base-200 px-8 md:px-16 py-20 md:my-20 rounded-[40px] w-11/12 mx-auto"
        >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Image */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: false }}
                    className="flex justify-center h-full"
                >
                    <img
                        src={faqImg}
                        alt="car"
                        className="w-full h-full object-contain rounded-xl"
                    />
                </motion.div>

                {/* Right FAQ */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: false }}
                    className="h-full flex flex-col justify-center"
                >
                    <p className="text-red-500 font-medium flex items-center gap-2 mb-1 text-lg">
                        <span className="text-xl">✱</span> Frequently Asked Questions
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-6 text-gray-800">
                        Everything you need to <br /> know about our services
                    </h2>

                    {/* Accordion */}
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.1 * index }}
                                viewport={{ once: false }}
                                className="bg-white border border-gray-200 rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-200"
                            >
                                <button
                                    onClick={() => toggleIndex(index)}
                                    className="w-full flex justify-between items-center text-left font-semibold text-lg text-gray-800"
                                >
                                    {faq.question}
                                    {openIndex === index ? (
                                        <FaChevronUp className="text-orange-500" />
                                    ) : (
                                        <FaChevronDown className="text-orange-500" />
                                    )}
                                </button>
                                {openIndex === index && faq.answer && (
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.3 }}
                                        className="text-gray-600 mt-3 text-sm md:text-base"
                                    >
                                        {faq.answer}
                                    </motion.p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default FAQ;
