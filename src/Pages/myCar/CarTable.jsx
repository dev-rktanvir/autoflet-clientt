import React from 'react';
import { Link } from 'react-router';

const CarTable = ({ cars, onEdit, onDelete }) => {
    if (!cars || cars.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[70vh] text-center px-4">
                <p className="mb-4 text-xl font-heading font-semibold text-gray-600 dark:text-gray-300">
                    No cars added yet.
                </p>
                <Link to="/add-car">
                    <button className="btn btn-primary font-heading text-white shadow-md hover:scale-105 transition">
                        Add Car
                    </button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">

            {/* ✅ Table for large screen */}
            <div className="hidden lg:block h-[70vh]">
                <table className="table w-full text-sm sm:text-base shadow-xl rounded-lg overflow-hidden">
                    <thead className="bg-base-200 font-heading text-secondary uppercase tracking-wide">
                        <tr>
                            <th className="p-2 sm:p-4">Image</th>
                            <th className="p-2 sm:p-4">Model</th>
                            <th className="p-2 sm:p-4">Daily Price</th>
                            <th className="p-2 sm:p-4">Bookings</th>
                            <th className="p-2 sm:p-4">Status</th>
                            <th className="p-2 sm:p-4">Date Added</th>
                            <th className="p-2 sm:p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-base-100">
                        {cars.map((car) => (
                            <tr key={car._id} className="hover:bg-base-200 transition font-body">
                                <td className="p-2 sm:p-4">
                                    <img
                                        src={car.imageUrl}
                                        alt={car.carModel}
                                        className="w-20 h-14 object-cover rounded-md border shadow-sm"
                                    />
                                </td>
                                <td className="font-medium p-2 sm:p-4 font-heading">{car.carModel}</td>
                                <td className="text-green-600 font-semibold p-2 sm:p-4">${car.rentalPrice}</td>
                                <td className="font-semibold p-2 sm:p-4">{car.bookingCount}</td>
                                <td className="p-2 sm:p-4">
                                    <span
                                        className={`badge font-body font-medium ${car.availability ? 'badge-success' : 'badge-error'}`}
                                    >
                                        {car.availability ? 'Available' : 'Unavailable'}
                                    </span>
                                </td>
                                <td className="font-body font-semibold p-2 sm:p-4">
                                    {new Date(car.dateAdded).toLocaleDateString()}
                                </td>
                                <td className="p-2 sm:p-4">
                                    <div className="flex flex-wrap gap-2 font-heading">
                                        <button
                                            className="btn btn-sm btn-outline btn-info"
                                            onClick={() => onEdit(car)}
                                        >
                                            Update
                                        </button>
                                        <button
                                            className="btn btn-sm btn-outline btn-error"
                                            onClick={() => onDelete(car)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ✅ Card format for small screens */}
            <div className="block lg:hidden space-y-4">
                {cars.map((car) => (
                    <div
                        key={car._id}
                        className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition"
                    >
                        <img
                            src={car.imageUrl}
                            alt={car.carModel}
                            className="w-full h-40 object-cover rounded-md mb-4"
                        />

                        <div className="space-y-1 font-body">
                            <h3 className="text-xl font-bold font-heading">{car.carModel}</h3>
                            <p className="text-sm text-gray-500">Reg No: {car.registrationNumber}</p>
                            <p className="text-green-600 font-semibold text-base">${car.rentalPrice} / day</p>
                            <p className="text-gray-600 text-sm">Bookings: {car.bookingCount}</p>
                            <p className="text-sm">
                                <span
                                    className={`badge font-medium ${car.availability ? 'badge-success' : 'badge-error'}`}
                                >
                                    {car.availability ? 'Available' : 'Unavailable'}
                                </span>
                            </p>
                            <p className="text-sm text-gray-500">
                                Added: {new Date(car.dateAdded).toLocaleDateString()}
                            </p>
                        </div>

                        <div className="mt-4 flex flex-col gap-2">
                            <button
                                className="btn btn-sm btn-outline btn-info w-full"
                                onClick={() => onEdit(car)}
                            >
                                Update
                            </button>
                            <button
                                className="btn btn-sm btn-outline btn-error w-full"
                                onClick={() => onDelete(car)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CarTable;
