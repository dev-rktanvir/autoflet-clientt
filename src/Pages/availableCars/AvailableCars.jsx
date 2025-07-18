import React, { useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import { motion } from "framer-motion";
import { FaTh, FaBars } from "react-icons/fa";
import { AiOutlineCar } from "react-icons/ai";

const AvailableCars = () => {
    const cars = useLoaderData();
    const [view, setView] = useState("grid");
    const [sortBy, setSortBy] = useState("newest");
    const navigate = useNavigate();

    const sortedCars = [...cars].sort((a, b) => {
        switch (sortBy) {
            case "newest":
                return new Date(b.dateAdded) - new Date(a.dateAdded);
            case "oldest":
                return new Date(a.dateAdded) - new Date(b.dateAdded);
            case "lowest":
                return a.price - b.price;
            case "highest":
                return b.price - a.price;
            default:
                return 0;
        }
    });

    return (
        <div className="px-4 py-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center mb-8 gap-4">
                <h2 className="text-3xl font-bold text-base-content">Available Cars</h2>

                <div className="flex items-center gap-3">
                    {/* Sorting */}
                    <select
                        className="select select-bordered w-44"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="lowest">Price Low to High</option>
                        <option value="highest">Price High to Low</option>
                    </select>

                    {/* Toggle View */}
                    <button
                        className={`btn btn-sm ${view === "grid" ? "btn-primary" : "btn-outline"}`}
                        onClick={() => setView("grid")}
                        title="Grid View"
                    >
                        <FaTh />
                    </button>
                    <button
                        className={`btn btn-sm ${view === "list" ? "btn-primary" : "btn-outline"}`}
                        onClick={() => setView("list")}
                        title="List View"
                    >
                        <FaBars />
                    </button>
                </div>
            </div>

            {/* Cars Display */}
            <div className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
                {sortedCars.map((car, index) => (
                    <motion.div
                        key={car._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className={`rounded-xl bg-base-100 shadow-md hover:shadow-xl transition-all overflow-hidden ${view === "list" ? "flex flex-col sm:flex-row items-center gap-6 p-4" : ""
                            }`}
                    >
                        {/* Image */}
                        <div className={view === "grid" ? "h-48 w-full overflow-hidden" : "w-full sm:w-48 h-36"}>
                            <img
                                src={car.imageUrl}
                                alt={car.carModel}
                                className="w-full h-full object-cover rounded-lg transform hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        {/* Details */}
                        <div className={view === "grid" ? "p-4 space-y-2" : "flex-1 space-y-2"}>
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-semibold text-base-content">{car.carModel}</h3>
                                <span className="text-primary font-bold">${car.rentalPrice}/day</span>
                            </div>

                            <div className="text-sm text-gray-500 flex flex-wrap items-center gap-4">
                                <span className="badge badge-primary text-white">Reg-No:{car.registrationNumber}</span>
                                <span className="flex items-center gap-1">
                                    <AiOutlineCar />Location: {car.location || "Auto"}
                                </span>
                            </div>

                            <button
                                className="btn btn-sm btn-primary mt-2"
                                onClick={() => navigate(`/car-details/${car._id}`)}
                            >
                                Book Now
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default AvailableCars;
