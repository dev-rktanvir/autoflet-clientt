import { Link } from 'react-router';
import register from '../../assets/lottifiles/register.json';
import Lottie from 'lottie-react';

const Register = () => {
    const handleRegister = e => {
        // Prevent form reload
        e.preventDefault();
        // collect form data
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;
    }
    return (
        <div className="min-h-[80vh] w-11/12 mx-auto flex flex-col md:flex-row items-center justify-center bg-base-100">
            {/* Left: Form */}
            <div className="w-full md:w-1/2 p-8 md:p-16">
                <h2 className="text-3xl font-bold mb-6 text-center md:text-left">Create Account</h2>
                <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                        <label className="label">
                            <span className="label-text">Name</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Your name"
                            name='name'
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="label">
                            <span className="label-text">Email</span>
                        </label>
                        <input
                            type="email"
                            placeholder="Email"
                            name='email'
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="label">
                            <span className="label-text">Password</span>
                        </label>
                        <input
                            type="password"
                            placeholder="Password"
                            name='password'
                            className="input input-bordered w-full"
                        />
                    </div>
                    <button type='submit' className="btn btn-primary w-full mt-4">Register</button>
                </form>
                <p className="text-sm mt-4 text-center">
                    Already have an account?{' '}
                    <Link to="/login" className="link link-primary">
                        Login here
                    </Link>
                </p>
            </div>

            {/* Right: Image */}
            <div className="w-3/4 md:w-1/2 h-[300px] md:h-screen">
                <Lottie animationData={register} loop={true}></Lottie>
            </div>
        </div>
    );
};

export default Register;
