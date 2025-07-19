import { formatDistanceToNow } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

const RecentListing = () => {
    const [carData, setCarData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch('https://auto-fleet-server.vercel.app/all-cars?limit=6')
            .then(res => res.json())
            .then((data) => {
                setCarData(data);
            })
            .catch((err) => {
                console.error(err);
            });
    }, []);

    return (
        <section className="py-12 bg-base-100">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 text-center">Recent Listings</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {carData.map((car) => (
                        <div
                            key={car._id}
                            className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-xl"
                            onClick={() => navigate(`/car-details/${car._id}`)} // ✅ ক্লিক করলে রিডাইরেক্ট
                        >
                            <img
                                src={car.imageUrl}
                                alt={car.carModel}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-4">
                                <h3 className="text-xl font-semibold mb-1">{car.carModel}</h3>
                                <p className="text-lg font-bold text-primary">${car.rentalPrice}/day</p>

                                <div className="flex items-center justify-between mt-3">
                                    <span
                                        className={`badge text-white bg-primary border-none font-heading py-4 ${car.availability ? 'badge-success' : 'badge-error'
                                            }`}
                                    >
                                        {car.availability ? 'Available' : 'Unavailable'}
                                    </span>
                                    <span className="text-sm text-gray-500">
                                        Booked {car.bookingCount} times
                                    </span>
                                </div>

                                <p className="mt-2 text-sm text-gray-400">
                                    Added {formatDistanceToNow(new Date(car.dateAdded), { addSuffix: true })}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RecentListing;
