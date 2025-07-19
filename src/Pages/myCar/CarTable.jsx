import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import Modal from './Modal';
import axios from 'axios';
import Swal from 'sweetalert2';

const CarTable = ({ myCars: initialCars }) => {
    const [myCars, setMyCars] = useState(initialCars);
    const [selectedCar, setSelectedCar] = useState(null);
    const [sortBy, setSortBy] = useState("newest");
    const modalRef = useRef();

    const handleCarUpdated = (updatedCar) => {
        setMyCars(prevCars =>
            prevCars.map(car => car._id === updatedCar._id ? updatedCar : car)
        );
    };

    const handleUpdate = (id) => {
        const foundCar = myCars.find(car => car._id === id);
        setSelectedCar(foundCar);
        document.activeElement?.blur();
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!'
        });

        if (result.isConfirmed) {
            try {
                await axios.delete(`https://auto-fleet-server.vercel.app/car-delete/${id}`);
                setMyCars(prevCars => prevCars.filter(car => car._id !== id));
                Swal.fire('Deleted!', 'The car has been deleted.', 'success');
            } catch (error) {
                console.error("Error deleting car:", error);
                Swal.fire('Error!', 'Failed to delete the car. Please try again.', 'error');
            }
        }
    };

    useEffect(() => {
        if (selectedCar && modalRef.current) {
            modalRef.current.showModal();
        }
    }, [selectedCar]);

    if (!myCars || myCars.length === 0) {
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

    const sortedCars = [...myCars].sort((a, b) => {
        switch (sortBy) {
            case "newest":
                return new Date(b.dateAdded) - new Date(a.dateAdded);
            case "oldest":
                return new Date(a.dateAdded) - new Date(b.dateAdded);
            case "lowest":
                return a.rentalPrice - b.rentalPrice;
            case "highest":
                return b.rentalPrice - a.rentalPrice;
            default:
                return 0;
        }
    });

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">

            {/* Sorting Dropdown */}
            <div className="flex justify-end mb-4">
                <select
                    className="select select-bordered w-52"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="newest">Date Added: Newest First</option>
                    <option value="oldest">Date Added: Oldest First</option>
                    <option value="lowest">Price: Low to High</option>
                    <option value="highest">Price: High to Low</option>
                </select>
            </div>

            {/* Table View for Desktop */}
            <div className="hidden lg:block h-[70vh] overflow-y-auto">
                <table className="table w-full text-sm sm:text-base shadow-xl rounded-lg overflow-hidden">
                    <thead className="bg-base-200 font-heading text-secondary uppercase tracking-wide">
                        <tr>
                            <th>Image</th>
                            <th>Model</th>
                            <th>Daily Price</th>
                            <th>Bookings</th>
                            <th>Status</th>
                            <th>Date Added</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-base-100">
                        {sortedCars.map((car) => (
                            <tr key={car._id} className="hover:bg-base-200 transition font-body">
                                <td>
                                    <img
                                        src={car.imageUrl}
                                        alt={car.carModel}
                                        className="w-20 h-14 object-cover rounded-md border shadow-sm"
                                    />
                                </td>
                                <td className="font-heading font-medium">{car.carModel}</td>
                                <td className="text-green-600 font-semibold">${car.rentalPrice}</td>
                                <td className="font-semibold">{car.bookingCount}</td>
                                <td>
                                    <span className={`badge font-heading text-white bg-primary border-none py-3 ${car.availability ? 'badge-success' : 'badge-error'}`}>
                                        {car.availability ? 'Available' : 'Unavailable'}
                                    </span>
                                </td>
                                <td>{new Date(car.dateAdded).toLocaleDateString()}</td>
                                <td>
                                    <div className="flex gap-2">
                                        <button
                                            className="btn btn-sm btn-outline btn-info"
                                            onClick={() => handleUpdate(car._id)}
                                        >
                                            Update
                                        </button>
                                        <button
                                            className="btn btn-sm btn-outline btn-error"
                                            onClick={() => handleDelete(car._id)}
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

            {/* Mobile Card View */}
            <div className="block lg:hidden space-y-4">
                {sortedCars.map((car) => (
                    <div
                        key={car._id}
                        className="bg-white rounded-lg shadow-md p-4 font-body hover:shadow-lg transition"
                    >
                        <img
                            src={car.imageUrl}
                            alt={car.carModel}
                            className="w-full h-48 object-cover rounded-md mb-4"
                        />

                        <div className="space-y-2 mb-4">
                            <h3 className="text-xl font-bold font-heading">{car.carModel}</h3>
                            <p className="text-sm text-gray-500">Reg No: {car.registrationNumber}</p>
                            <p className="text-green-600 font-semibold text-base">${car.rentalPrice} / day</p>
                            <p className="text-gray-600 text-sm">Bookings: {car.bookingCount}</p>
                            <p className="text-sm">
                                <span className={`badge font-medium ${car.availability ? 'badge-success' : 'badge-error'}`}>
                                    {car.availability ? 'Available' : 'Unavailable'}
                                </span>
                            </p>
                            <p className="text-sm text-gray-500">
                                Added: {new Date(car.dateAdded).toLocaleDateString()}
                            </p>
                        </div>

                        <div className="mt-4 flex flex-col sm:flex-row gap-2">
                            <button
                                className="btn btn-sm btn-outline btn-info w-full"
                                onClick={() => handleUpdate(car._id)}
                            >
                                Update
                            </button>
                            <button
                                className="btn btn-sm btn-outline btn-error w-full"
                                onClick={() => handleDelete(car._id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            <Modal
                key={selectedCar?._id}
                car={selectedCar}
                modalRef={modalRef}
                onClose={() => setSelectedCar(null)}
                onCarUpdated={handleCarUpdated}
            />
        </div>
    );
};

export default CarTable;
