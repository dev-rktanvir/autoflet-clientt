import React from 'react';
import { IoMdClose } from 'react-icons/io';

const UpdateModal = ({ car, onClose }) => {
    return (
        <div className="fixed inset-0 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 px-2 sm:px-4">
            <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-2xl w-full max-w-2xl relative border-t-8 border-primary transition-all scale-100">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-red-600 hover:text-red-800 text-2xl transition"
                    title="Close"
                >
                    <IoMdClose />
                </button>

                {/* Heading */}
                <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-gray-800 font-heading border-b pb-2">
                    Update Car: <span className="text-primary">{car.carModel}</span>
                </h2>

                {/* Form */}
                <form className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 font-body">
                    <input
                        name="carModel"
                        type="text"
                        placeholder="Car Model"
                        defaultValue={car.carModel}
                        className="input input-bordered w-full"
                        required
                    />

                    <input
                        name="rentalPrice"
                        type="number"
                        placeholder="Daily Rental Price"
                        defaultValue={car.rentalPrice}
                        className="input input-bordered w-full"
                        required
                    />

                    <input
                        name="registrationNumber"
                        type="text"
                        placeholder="Registration Number"
                        defaultValue={car.registrationNumber}
                        className="input input-bordered w-full"
                        required
                    />

                    <input
                        name="features"
                        type="text"
                        placeholder="Features (GPS, AC...)"
                        defaultValue={car.features?.join(', ')}
                        className="input input-bordered w-full"
                    />

                    <input
                        name="imageUrl"
                        type="url"
                        placeholder="Image URL"
                        defaultValue={car.imageUrl}
                        className="input input-bordered w-full"
                        required
                    />

                    <input
                        name="location"
                        type="text"
                        placeholder="Location"
                        defaultValue={car.location}
                        className="input input-bordered w-full"
                        required
                    />

                    <div className="md:col-span-2">
                        <textarea
                            name="description"
                            placeholder="Car Description"
                            defaultValue={car.description}
                            className="textarea textarea-bordered w-full"
                            rows="4"
                        ></textarea>
                    </div>

                    <div className="md:col-span-2 flex flex-wrap items-center gap-3">
                        <label className="label cursor-pointer">
                            <span className="label-text text-base sm:text-lg font-medium font-body">
                                Available for Rent?
                            </span>
                            <input
                                name="availability"
                                type="checkbox"
                                className="toggle toggle-primary ml-3"
                                defaultChecked={car.availability}
                            />
                        </label>
                    </div>

                    <div className="md:col-span-2">
                        <button
                            type="submit"
                            className="btn btn-primary text-white font-body w-full text-base sm:text-lg hover:scale-[1.02] transition"
                        >
                            Update Car
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateModal;
