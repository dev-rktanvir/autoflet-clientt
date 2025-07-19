import React from 'react';
import { Link } from 'react-router';
import { FaCarSide } from 'react-icons/fa';
import picture from "../../assets/heroBg.jpg";

const Banner = () => {
    return (
        <div className="relative w-full h-[90vh]">
            {/* Background image/video */}
            <div className="absolute inset-0">
                <img
                    src={picture} // Replace with your image path
                    alt="Luxury Cars"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black opacity-40"></div>
            </div>

            {/* Overlay content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
                <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
                    Drive Your Dreams Today!
                </h1>
                <p className="mt-4 text-xl font-light drop-shadow">
                    Your Next Car Awaits You.
                </p>
                <Link to='/available-car'>
                    <button className="mt-8 btn btn-primary gap-2 shadow-lg">
                        <FaCarSide className="text-xl" />
                        View Available Cars
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default Banner;
