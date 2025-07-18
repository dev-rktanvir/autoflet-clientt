import { Link } from 'react-router';
import register from '../../assets/lottifiles/register.json';
import Lottie from 'lottie-react';
import { useContext } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import Swal from 'sweetalert2';
import { updateProfile } from 'firebase/auth';

const Register = () => {
    const { createUser, googleLogin, setUser } = useContext(AuthContext);

    const handleRegister = e => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;
        const photo = form.photo.value;

        if (!name || !email || !password || !photo) {
            Swal.fire({
                title: "Error!",
                text: "All fields are required.",
                icon: "error"
            });
            return;
        }

        if (password.length < 6) {
            Swal.fire({
                title: "Error!",
                text: "Password must be at least 6 characters long.",
                icon: "error"
            });
            return;
        }

        createUser(email, password)
            .then(data => {
                const user = data.user;
                updateProfile(user, {
                    displayName: name,
                    photoURL: photo
                });
                Swal.fire({
                    title: "Success!",
                    text: "Registration Successful!",
                    icon: "success"
                });
                form.reset();
            })
            .catch(error => {
                Swal.fire({
                    title: "Registration Failed!",
                    text: error.message,
                    icon: "error"
                });
            });
    };

    const handleGoogleLogin = () => {
        googleLogin()
            .then(result => {
                const user = result.user;
                setUser(user);
                Swal.fire({
                    title: "Good job!",
                    text: "Login Successful!",
                    icon: "success"
                });
            })
            .catch(error => {
                console.error('Google Sign-In Error:', error);
            });
    }

    return (
        <div className="min-h-[80vh] w-11/12 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center bg-base-100 my-16 rounded-lg shadow-lg overflow-hidden">
            {/* Left: Form */}
            <div className="w-full md:w-1/2 p-10 md:p-16 bg-white rounded-lg">
                <h2 className="text-4xl font-extrabold mb-8 text-center md:text-left text-primary">Create Account</h2>
                <form onSubmit={handleRegister} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="label font-semibold text-secondary mb-2 block">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            placeholder="Your name"
                            name='name'
                            required
                            className="input input-bordered w-full border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="label font-semibold text-secondary mb-2 block">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Email"
                            name='email'
                            required
                            className="input input-bordered w-full border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="label font-semibold text-secondary mb-2 block">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Password"
                            name='password'
                            required
                            className="input input-bordered w-full border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                        />
                    </div>
                    <div>
                        <label htmlFor="photo" className="label font-semibold text-secondary mb-2 block">
                            Photo URL
                        </label>
                        <input
                            type="url"
                            id="photo"
                            placeholder="Photo URL"
                            name='photo'
                            required
                            className="input input-bordered w-full border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                        />
                    </div>

                    <button type='submit' className="btn btn-primary w-full py-3 font-semibold text-lg rounded-md hover:bg-primary/90 transition">
                        Register
                    </button>
                </form>

                <div className="divider my-10">OR</div>

                <button
                    onClick={handleGoogleLogin}
                    className="btn btn-outline w-full flex items-center justify-center gap-3 py-3 rounded-md hover:bg-gray-100 transition"
                >
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-6 h-6" />
                    Continue with Google
                </button>

                <p className="text-sm mt-6 text-center text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="link link-primary font-semibold hover:underline">
                        Login here
                    </Link>
                </p>
            </div>

            {/* Right: Lottie Animation */}
            <div className="w-3/4 md:w-1/2 h-[320px] md:h-[100vh] flex items-center justify-center">
                <Lottie animationData={register} loop={true}></Lottie>
            </div>
        </div>
    );
};

export default Register;
