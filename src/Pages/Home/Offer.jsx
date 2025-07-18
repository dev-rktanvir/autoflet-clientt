import React from 'react';
import { motion } from 'framer-motion';
import Countdown from 'react-countdown';
import { Link } from 'react-router';

const featuredOffer = {
  title: 'Limited Time: 25% Off on All SUVs!',
  description: 'Offer valid until the end of this week. Book your ride now and save big!',
  image: 'https://i.ibb.co/twKzVDZV/gallery-5.jpg',
  button: 'Book Now',
  deadline: Date.now() + 1000 * 60 * 60 * 24 * 2, // 2 days from now
};

const offers = [
  {
    id: 1,
    title: 'Weekend Ride at 15% Off',
    description: 'Book between Friday and Sunday and enjoy a discount.',
    image: 'https://i.ibb.co/jkNZkFYg/gallery-1.jpg',
    button: 'Book Now',
    badge: 'Weekend Deal',
  },
  {
    id: 2,
    title: 'Luxury Car for $99/day!',
    description: 'Drive premium for less. Limited holiday offer.',
    image: 'https://i.ibb.co/Y7vFq6bj/gallery-6.jpg',
    button: 'Book Now',
    badge: 'Hot Offer',
  },
  {
    id: 3,
    title: 'Electric Cars at 20% Off',
    description: 'Eco-friendly rides at discounted rates.',
    image: 'https://i.ibb.co/NnTP0C9Z/gallery-7.jpg',
    button: 'Book Now',
    badge: 'Eco Deal',
  },
];

const Offer = () => {
  return (
    <section className="w-11/12 mx-auto py-16">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-3">Special Offers</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Grab our limited-time promotions and drive in style.
        </p>
      </div>

      {/* Featured Offer Banner */}
      <motion.div
        className="relative bg-black rounded-xl overflow-hidden mb-10"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src={featuredOffer.image}
          alt="Featured SUV"
          className="w-full h-64 object-cover  opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col justify-center p-10 text-white">
          <h3 className="text-3xl font-bold mb-2">{featuredOffer.title}</h3>
          <p className="mb-4">{featuredOffer.description}</p>
          <Countdown
            date={featuredOffer.deadline}
            renderer={({ hours, minutes, seconds }) => (
              <p className="mb-4 font-mono text-lg text-yellow-400">
                ⏳ Ends in {hours}h {minutes}m {seconds}s
              </p>
            )}
          />
          <Link to='/available-car'>
            <button className="bg-primary hover:bg-orange-600 transition px-5 py-2 rounded-md font-medium cursor-pointer">
              {featuredOffer.button}
            </button>
          </Link>
        </div>
      </motion.div>

      {/* Grid Offer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((offer, index) => (
          <motion.div
            key={offer.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
          >
            {/* Image */}
            <img
              src={offer.image}
              alt={offer.title}
              className="w-full h-40 object-cover"
            />

            {/* Content */}
            <div className="p-6 relative">
              <span className="absolute top-4 right-4 bg-primary text-white text-xs px-3 py-1 rounded-full shadow">
                {offer.badge}
              </span>
              <h4 className="text-xl font-semibold mb-2">{offer.title}</h4>
              <p className="text-gray-600 mb-4">{offer.description}</p>
              <Link to='/available-car'>
                <button className="bg-primary hover:bg-orange-600 text-white px-4 py-2 rounded-md transition font-medium cursor-pointer">
                  {offer.button}
                </button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Offer;
