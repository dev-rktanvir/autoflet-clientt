import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-base-200 text-center px-4">
            <img
                src="https://i.ibb.co/yY6n7Yf/404.gif"
                alt="404 Not Found"
                className="w-full max-w-md mb-8"
            />
            <h1 className="text-4xl font-bold text-primary mb-4">Oops! Page Not Found</h1>
            <p className="text-lg text-gray-600 mb-6">
                The page you are looking for does not exist.
            </p>
            <Link to="/">
                <button className="btn btn-primary">Back to Home</button>
            </Link>
        </div>
    );
};

export default ErrorPage;
