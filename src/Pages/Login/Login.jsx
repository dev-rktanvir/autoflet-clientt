import { Link, useLocation, useNavigate } from 'react-router';
import login from '../../assets/lottifiles/login.json';
import Lottie from 'lottie-react';
import { useContext } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import Swal from 'sweetalert2';

const Login = () => {
    const { loginUser, googleLogin, setUser } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const handleLogin = e => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        loginUser(email, password)
            .then(data => {
                const user = data.user;
                setUser(user);
                Swal.fire({
                    title: "Login Successful!",
                    text: "Welcome back!",
                    icon: "success"
                });
                const from = location.state?.from || "/";
                navigate(from, { replace: true });
            })
            .catch(error => {
                console.error('Login Error:', error);
                Swal.fire({
                    title: "Login Failed!",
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
                    title: "Login Successful!",
                    text: `Welcome ${user.displayName}`,
                    icon: "success"
                });
                navigate(`${location.state ? location.state : '/'}`);
            })
            .catch(error => {
                console.error('Google Sign-In Error:', error);
                Swal.fire({
                    title: "Login Failed!",
                    text: error.message,
                    icon: "error"
                });
            });
    };

    return (
        <div className="min-h-[80vh] w-11/12 max-w-6xl mx-auto my-16 flex flex-col md:flex-row items-center justify-center bg-base-100 mt-10 rounded-lg shadow-lg overflow-hidden">
            {/* Left: Form */}
            <div className="w-full md:w-1/2 p-10 md:p-16 bg-white rounded-lg">
                <h2 className="text-4xl font-extrabold mb-8 text-center md:text-left text-primary">Welcome Back</h2>
                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="label font-semibold text-secondary mb-2 block">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email"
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
                            placeholder="Enter your password"
                            name='password'
                            required
                            className="input input-bordered w-full border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                        />
                    </div>
                    <button
                        type='submit'
                        className="btn btn-primary w-full py-3 font-semibold text-lg rounded-md hover:bg-primary/90 transition"
                    >
                        Login
                    </button>
                </form>

                <div className="divider my-10">OR</div>

                <button
                    onClick={handleGoogleLogin}
                    className="btn btn-outline w-full flex items-center justify-center gap-3 py-3 rounded-md hover:bg-gray-100 transition"
                >
                    <img
                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                        alt="Google"
                        className="w-6 h-6"
                    />
                    Continue with Google
                </button>

                <p className="text-sm mt-6 text-center text-gray-600">
                    Don't have an account?{' '}
                    <Link to="/register" className="link link-primary font-semibold hover:underline">
                        Register here
                    </Link>
                </p>
            </div>

            {/* Right: Lottie Animation */}
            <div className="w-3/4 md:w-1/2 h-[320px] md:h-[100vh] flex items-center justify-center">
                <Lottie animationData={login} loop={true} />
            </div>
        </div>
    );
};

export default Login;
