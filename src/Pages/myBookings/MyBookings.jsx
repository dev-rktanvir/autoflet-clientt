import React, { useContext, useState } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import Swal from "sweetalert2";
import { useLoaderData } from "react-router";
import "sweetalert2/dist/sweetalert2.min.css";
import axios from "axios";
import { FaTrash, FaRegCalendarAlt } from "react-icons/fa";

const MyBookings = () => {
    const bookings = useLoaderData();
    console.log(bookings);
    const { user } = useContext(AuthContext);
    const [data, setData] = useState(bookings || []);

    const formatDateTime = (iso) => {
        const d = new Date(iso);
        const dd = String(d.getDate()).padStart(2, "0");
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const yyyy = d.getFullYear();
        const hh = String(d.getHours()).padStart(2, "0");
        const mi = String(d.getMinutes()).padStart(2, "0");
        return `${dd}-${mm}-${yyyy} ${hh}:${mi}`;
    };

    const handleCancel = (id) => {
        Swal.fire({
            title: "Cancel Booking?",
            text: "Are you sure you want to cancel this booking?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, Cancel",
            cancelButtonText: "No",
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
        }).then((res) => {
            if (res.isConfirmed) {
                axios.patch(`http://localhost:5000/updateOrder/${id}`, { status: "Canceled" })
                    .then(response => {
                        if (response.data.modifiedCount > 0) {
                            setData(prev => prev.map(b => b.id === id ? { ...b, status: "Canceled" } : b));
                            Swal.fire({
                                title: "Canceled",
                                text: "Your booking has been canceled.",
                                icon: "success",
                                confirmButtonColor: "#ff3600",
                                customClass: {
                                    popup: "rounded-xl shadow-lg px-6 py-4",
                                    confirmButton: "font-heading text-white text-lg py-2 px-6 rounded-lg"
                                }
                            });
                        } else {
                            Swal.fire("No changes made.", "", "info");
                        }
                    })
                    .catch(error => {
                        console.error(error);
                        Swal.fire("Error", "Could not cancel booking", "error");
                    });
            }
        });
    };


    const handleModify = (id) => {
        console.log(id)
        Swal.fire({
            title: `<span class="text-xl font-heading text-primary">Modify Booking Dates</span>`,
            html: `
            <input type="datetime-local" id="startDt" class="swal2-input font-body" placeholder="New Start">
            <input type="datetime-local" id="endDt" class="swal2-input font-body" placeholder="New End">
        `,
            showCancelButton: true,
            confirmButtonText: "Confirm",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#ff3600",
            cancelButtonColor: "#040401",
            background: "#ffffff",
            customClass: {
                popup: "rounded-2xl shadow-lg px-6 py-5",
                confirmButton: "font-heading text-white text-lg py-2 px-6 rounded-lg",
                cancelButton: "ml-2 text-body text-base"
            },
            preConfirm: () => {
                const start = document.getElementById("startDt").value;
                const end = document.getElementById("endDt").value;
                if (!start || !end) {
                    Swal.showValidationMessage("Both dates are required");
                }
                return { start, end };
            }
        }).then((res) => {
            if (res.isConfirmed) {
                const journeyStart = new Date(res.value.start).toISOString();
                const journeyEnd = new Date(res.value.end).toISOString();

                // 🔁 Send updated data to backend
                fetch(`http://localhost:5000/updateOrder/${id}`, {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ journeyStart, journeyEnd })
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.modifiedCount > 0) {
                            // ✅ Update local state (UI)
                            setData(prev =>
                                prev.map(b =>
                                    b.id === id
                                        ? { ...b, journeyStart, journeyEnd }
                                        : b
                                )
                            );

                            Swal.fire({
                                title: "Updated",
                                text: "Booking date updated successfully.",
                                icon: "success",
                                confirmButtonColor: "#ff3600",
                                customClass: {
                                    popup: "rounded-xl shadow-lg px-6 py-4",
                                    confirmButton: "font-heading text-white text-lg py-2 px-6 rounded-lg"
                                }
                            });
                        } else {
                            Swal.fire("No changes made.", "", "info");
                        }
                    })
                    .catch((err) => {
                        console.error(err);
                        Swal.fire("Error", "Could not update booking", "error");
                    });
            }
        });
    };


    if (!user) {
        return (
            <p className="text-center text-red-500 font-heading mt-10">
                Please log in to view your bookings.
            </p>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            <h2 className="text-4xl font-bold text-primary my-3 font-heading">My Bookings</h2>

            {/* ✅ Table for Desktop */}
            <div className="hidden lg:block h-[70vh] overflow-y-auto">
                <table className="table w-full text-sm sm:text-base shadow-xl rounded-lg overflow-hidden">
                    <thead className="bg-base-200 font-heading text-secondary uppercase tracking-wide">
                        <tr>
                            <th>Car</th>
                            <th>Model</th>
                            <th>Booking Date</th>
                            <th>Total Price</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-base-100 font-body">
                        {data.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="text-center py-6 text-gray-500">
                                    No bookings found.
                                </td>
                            </tr>
                        ) : data.map((b, idx) => (
                            <tr key={b._id} className="hover:bg-base-200 transition">
                                <td className="px-4 py-3">
                                    <img src={b.imageUrl} alt={b.carModel} className="w-20 h-14 object-cover rounded-md border shadow-sm" />
                                </td>
                                <td className="font-heading font-medium px-4 py-3">{b.carModel}</td>
                                <td className="px-4 py-3 font-heading font-medium">{formatDateTime(b.journeyStart)} <span className=" text-primary">To</span> {formatDateTime(b.journeyEnd)}</td>
                                <td className="text-green-600 font-semibold px-4 py-3">${b.rentalPrice}</td>
                                <td className="px-4 py-3">
                                    <span className={`badge bg-primary text-white font-medium font-body ${b.status === "Confirmed" ? "badge-success" :
                                        b.status === "Pending" ? "badge-warning" : "badge-error"}`}>
                                        {b.status}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleModify(b.id)}
                                            className="btn btn-sm btn-outline btn-info"
                                        >
                                           <FaRegCalendarAlt /> Modify Date
                                        </button>
                                        <button
                                            onClick={() => handleCancel(b.id)}
                                            className="btn btn-sm btn-outline btn-error"
                                        >
                                           <FaTrash /> Cancel
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ✅ Card for Mobile */}
            <div className="block lg:hidden space-y-4">
                {data.length === 0 ? (
                    <p className="text-gray-500 text-center">No bookings found.</p>
                ) : data.map(b => (
                    <div key={b._id} className="bg-white rounded-lg shadow-md p-4 font-body hover:shadow-lg transition">
                        <img src={b.imageUrl} alt={b.carModel} className="w-full h-48 object-cover rounded-md mb-4" />
                        <div className="space-y-2 mb-4">
                            <h3 className="text-xl font-bold font-heading">{b.carModel}</h3>
                            <p className="text-sm text-gray-500">Booked on: {formatDateTime(b.dateAdded)}</p>
                            <p className="text-green-600 font-semibold text-base">${b.rentalPrice} total</p>
                            <p className="text-sm">
                                <span className={`badge font-medium ${b.status === "Confirmed" ? "badge-success" :
                                    b.status === "Pending" ? "badge-warning" : "badge-error"}`}>
                                    {b.status}
                                </span>
                            </p>
                        </div>
                        <div className="mt-4 flex flex-col sm:flex-row gap-2">
                            <button
                                onClick={() => handleModify(b.id)}
                                className="btn btn-sm btn-outline btn-info w-full"
                            >
                                Modify
                            </button>
                            <button
                                onClick={() => handleCancel(b.id)}
                                className="btn btn-sm btn-outline btn-error w-full"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    );
};

export default MyBookings;
