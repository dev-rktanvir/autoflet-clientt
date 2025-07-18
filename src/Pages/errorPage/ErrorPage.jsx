import { Link } from 'react-router';
import error from '../../assets/lottifiles/error.json';
import Lottie from 'lottie-react';

const ErrorPage = () => {
    return (
        <div className="min-h-[80vh] w-11/12 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center bg-base-100 mt-16 mb-16 rounded-lg shadow-lg overflow-hidden">
            {/* Left: Text and Button */}
            <div className="w-full md:w-1/2 p-10 md:p-16 bg-white rounded-lg text-center md:text-left">
                <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6">404 - Page Not Found</h2>
                <p className="text-secondary text-lg mb-8">
                    Oops! The page you're looking for doesn't exist or has been moved.
                </p>
                <Link to="/">
                    <button className="btn btn-primary px-8 py-3 text-lg rounded-md hover:bg-primary/90 transition">
                        Back to Home
                    </button>
                </Link>
            </div>

            {/* Right: Image / GIF */}
            <div className="w-full md:w-1/2 h-[300px] md:h-[100vh] flex items-center justify-center bg-white">
                <Lottie animationData={error} loop={true} />
            </div>
        </div>
    );
};

export default ErrorPage;
