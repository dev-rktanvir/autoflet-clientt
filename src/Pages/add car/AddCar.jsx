import { use } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../provider/AuthProvider";
import axios from "axios";
import Swal from "sweetalert2";

const AddCar = () => {
    const { user } = use(AuthContext);
    const navigate = useNavigate();
    const currentUser = {
        name: user?.displayName,
        email: user?.email
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        const carData = {
            ...data,
            rentalPrice: parseFloat(data.rentalPrice),
            availability: data.availability === "on",
            features: data.features
                ? data.features.split(",").map((f) => f.trim())
                : [],
            bookingCount: 0,
            bookingStatus: "Available",
            dateAdded: new Date().toISOString(),
            addedBy: currentUser,
        };

        // send data to DB
        axios.post('http://localhost:5000/add-car', carData)
            .then(res => {
                if (res.data.insertedId) {
                    Swal.fire({
                        title: "Success!",
                        text: "Car Added Successfully!",
                        icon: "success"
                    });
                }
            })
            .catch(error => {
                console.log(error)
            })

        form.reset();
        navigate(`/my-cars/${user?.email}`);
    };

    return (
        <div className="min-h-screen bg-base-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-3xl bg-base-200 shadow-xl rounded-lg p-8 animate-fade-in">
                {/* Heading */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-primary mb-2 font-heading">Add Your Car</h1>
                    <p className="text-lg font-body text-secondary">
                        Fill the form below to list your car for rent
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 font-body"
                >
                    <input
                        name="carModel"
                        type="text"
                        placeholder="Car Model"
                        className="input input-bordered w-full"
                        required
                    />

                    <input
                        name="rentalPrice"
                        type="number"
                        placeholder="Daily Rental Price"
                        className="input input-bordered w-full"
                        required
                    />

                    <input
                        name="registrationNumber"
                        type="text"
                        placeholder="Vehicle Registration Number"
                        className="input input-bordered w-full"
                        required
                    />

                    <input
                        name="features"
                        type="text"
                        placeholder="Features (GPS, AC, etc)"
                        className="input input-bordered w-full"
                    />

                    <input
                        name="imageUrl"
                        type="url"
                        placeholder="Image URL"
                        className="input input-bordered w-full"
                        required
                    />

                    <input
                        name="location"
                        type="text"
                        placeholder="Location (e.g., Dhaka)"
                        className="input input-bordered w-full"
                        required
                    />

                    <div className="md:col-span-2">
                        <textarea
                            name="description"
                            placeholder="Car Description"
                            className="textarea textarea-bordered w-full"
                            rows="4"
                        ></textarea>
                    </div>

                    <div className="md:col-span-2 flex items-center gap-4">
                        <label className="label cursor-pointer">
                            <span className="label-text text-lg font-medium font-body">
                                Available for Rent?
                            </span>
                            <input
                                name="availability"
                                type="checkbox"
                                className="toggle toggle-primary ml-3"
                            />
                        </label>
                    </div>

                    <div className="md:col-span-2">
                        <button type="submit" className="btn btn-primary text-white font-body w-full text-lg">
                            Add Car
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCar;
