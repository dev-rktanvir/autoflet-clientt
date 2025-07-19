import React, { use, useState } from "react";
import { useParams, useNavigate, useLoaderData, useLocation } from "react-router";
import Swal from "sweetalert2";
import { FaStar } from "react-icons/fa";
import { MdOutlineLocalGasStation } from "react-icons/md";
import { AuthContext } from "../../provider/AuthProvider";
import axios from "axios";

const CarDetails = () => {
    const { user } = use(AuthContext);
    const cars = useLoaderData();
    const params = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const car = cars.find((c) => c._id === params.id);

    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    if (!car) return <p className="text-center text-red-500">Car not found!</p>;

    const handleBooking = () => {
        if (!user) {
            Swal.fire({
                title: "Login Required",
                text: "You must be logged in to book this car.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Login Now",
                cancelButtonText: "Cancel",
                confirmButtonColor: "#ff3600",
                cancelButtonColor: "#040401",
                background: "#ffffff",
                customClass: {
                    popup: "rounded-2xl shadow-lg px-6 py-5",
                    title: "text-xl font-heading text-primary",
                    content: "text-base font-body",
                    confirmButton: "font-heading text-white text-lg py-2 px-6 rounded-lg",
                    cancelButton: "ml-2 text-body text-base"
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate("/login", { state: { from: location.pathname } });
                }
            });
            return;
        }

        if (!startDate || !endDate) {
            Swal.fire({
                title: "Missing Dates",
                text: "Please select both journey start and end date with time.",
                icon: "error"
            });
            return;
        }

        const bookingData = {
            id: car._id,
            email: user.email,
            journeyStart: new Date(startDate).toISOString(),
            journeyEnd: new Date(endDate).toISOString(),
            status: "active"
        };

        axios.post('https://auto-fleet-server.vercel.app/bookings', bookingData)
            .then(res => {
                if (res.data.insertedId) {
                    Swal.fire({
                        title: "Booked!",
                        text: "Your car has been successfully booked.",
                        icon: "success",
                        confirmButtonColor: "#ff3600",
                        customClass: {
                            popup: "rounded-xl shadow-lg px-6 py-4",
                            confirmButton: "font-heading text-white text-lg py-2 px-6 rounded-lg"
                        }
                    });
                    navigate(`/my-bookings/${user?.email}`)
                }
            })
            .catch(error => {
                
            });
    };

    return (
        <div className="max-w-5xl mx-auto p-4 space-y-6">
            <button
                className="btn btn-sm btn-outline mb-2"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            {/* Title */}
            <h1 className="text-4xl font-bold text-primary my-2 font-heading">{car.carModel}</h1>

            {/* Image Section */}
            <div className="w-full h-96 rounded-xl overflow-hidden shadow-md">
                <img
                    src={car.imageUrl}
                    alt={car.carModel}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Info Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <p className="text-xl font-heading font-semibold text-primary">${car.rentalPrice} /day</p>
                    <div className="flex gap-3 mt-2 text-sm text-gray-500">
                        {car.registrationNumber && (
                            <span className="badge badge-primary text-white font-body">{car.registrationNumber}</span>
                        )}
                        {car.location && (
                            <span className="flex items-center gap-1 font-body">
                                <MdOutlineLocalGasStation /> {car.location}
                            </span>
                        )}
                    </div>

                    <div className="mt-4">
                        <span
                            className={`badge font-body text-white font-medium ${car.availability ? "badge-success" : "badge-error"
                                }`}
                        >
                            {car.availability ? "Available" : "Not Available"}
                        </span>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-heading font-semibold mb-2">Description</h3>
                    <p className="text-gray-600 font-body leading-relaxed">
                        {car.description}
                    </p>
                </div>
            </div>

            {/* Features Section */}
            {car.features && car.features.length > 0 && (
                <div className="mt-6">
                    <h3 className="text-lg font-heading font-semibold mb-2">Features</h3>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                        {car.features.map((feature, idx) => (
                            <li key={idx}>{feature}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Added by Section */}
            {car.addedBy && (
                <div className="mt-6">
                    <h3 className="text-lg font-heading font-semibold mb-2">Added By</h3>
                    <p className="text-gray-600">{car.addedBy.name} ({car.addedBy.email})</p>
                </div>
            )}

            {/* Select Booking Date */}
            <div className="bg-gray-100 rounded-xl p-6 mt-8 shadow-md">
                <h2 className="text-2xl font-heading text-primary font-bold mb-4 flex items-center gap-2">
                    Select Journey Dates
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-body text-base">
                    <div>
                        <label className="block mb-2 text-secondary font-medium">Journey Start</label>
                        <input
                            type="datetime-local"
                            className="input input-bordered w-full"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block mb-2 text-secondary font-medium">Journey End</label>
                        <input
                            type="datetime-local"
                            className="input input-bordered w-full"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Book Now Button */}
            <div className="text-center pt-6">
                <button className="btn btn-primary font-heading text-white px-6" onClick={handleBooking}>
                    Book Now
                </button>
            </div>
        </div>
    );
};

export default CarDetails;
