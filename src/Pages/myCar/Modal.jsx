import axios from 'axios';
import React, { useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Modal = ({ car, modalRef, onClose, onCarUpdated }) => {
    if (!car) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;

        const updatedCar = {
            carModel: form.carModel.value,
            rentalPrice: parseFloat(form.rentalPrice.value),
            registrationNumber: form.registrationNumber.value,
            features: form.features.value.split(',').map(f => f.trim()),
            imageUrl: form.imageUrl.value,
            location: form.location.value,
            description: form.description.value,
            availability: form.availability.checked,
        };

        // send data to DB
        axios.put(`https://auto-fleet-server.vercel.app/car-update/${car._id}`, updatedCar)
            .then(res => {
                if (res.data.modifiedCount) {
                    Swal.fire({
                        title: "Success!",
                        text: "Car Updated Successfully!",
                        icon: "success",
                        timer: 2000,
                        showConfirmButton: false
                    });
                    onCarUpdated({ ...car, ...updatedCar });
                    closeModal();
                } else {
                    Swal.fire({
                        title: "No Changes!",
                        text: "No fields were modified.",
                        icon: "info",
                        timer: 2000,
                        showConfirmButton: false
                    });
                }
            })
            .catch(error => {
                console.error(error);
                Swal.fire({
                    title: "Error!",
                    text: "Something went wrong while updating.",
                    icon: "error",
                    timer: 2500,
                    showConfirmButton: false
                });
            });
    };

    const closeModal = () => {
        modalRef.current?.close();
        setTimeout(() => {
            onClose();
        }, 100);
    };

    useEffect(() => {
        if (modalRef.current?.open) {
            const firstInput = modalRef.current.querySelector('input, textarea, button');
            firstInput?.focus();
        }
    }, [car, modalRef]);

    return (
        <dialog ref={modalRef} id="my_modal_5" className="modal modal-bottom sm:modal-middle">
            <div className="modal-box w-full max-w-4xl relative">

                <button
                    className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition text-xl"
                    onClick={closeModal}
                    title="Close"
                >
                    <FaTimes />
                </button>

                <h2 className="text-2xl font-bold mb-4 text-gray-800 font-heading border-b pb-2">
                    Update Car: <span className="text-primary">{car.carModel}</span>
                </h2>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 font-body">
                    <input
                        name="carModel"
                        type="text"
                        defaultValue={car.carModel}
                        placeholder="Car Model (e.g., Toyota Corolla)"
                        className="input input-bordered w-full"
                        required
                    />
                    <input
                        name="rentalPrice"
                        type="number"
                        defaultValue={car.rentalPrice}
                        placeholder="Rental Price (e.g., 50)"
                        className="input input-bordered w-full"
                        required
                    />
                    <input
                        name="registrationNumber"
                        type="text"
                        defaultValue={car.registrationNumber}
                        placeholder="Registration Number (e.g., AB-1234)"
                        className="input input-bordered w-full"
                        required
                    />
                    <input
                        name="features"
                        type="text"
                        defaultValue={car.features?.join(', ')}
                        placeholder="Features (comma-separated, e.g., AC, GPS, Bluetooth)"
                        className="input input-bordered w-full"
                    />
                    <input
                        name="imageUrl"
                        type="url"
                        defaultValue={car.imageUrl}
                        placeholder="Image URL"
                        className="input input-bordered w-full"
                        required
                    />
                    <input
                        name="location"
                        type="text"
                        defaultValue={car.location}
                        placeholder="Location (e.g., Dhaka)"
                        className="input input-bordered w-full"
                        required
                    />

                    <div className="md:col-span-2">
                        <textarea
                            name="description"
                            defaultValue={car.description}
                            placeholder="Description about the car..."
                            className="textarea textarea-bordered w-full"
                            rows="4"
                        />
                    </div>

                    <div className="md:col-span-2 flex items-center gap-3">
                        <label className="label cursor-pointer">
                            <span className="label-text font-medium">Available for Rent?</span>
                            <input
                                name="availability"
                                type="checkbox"
                                className="toggle toggle-primary ml-3"
                                defaultChecked={car.availability}
                            />
                        </label>
                    </div>

                    <div className="md:col-span-2">
                        <button type="submit" className="btn btn-primary text-white font-body w-full hover:scale-105 transition">
                            Update Car
                        </button>
                    </div>
                </form>

            </div>
        </dialog>
    );
};

export default Modal;