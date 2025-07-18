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
        <div className="min-h-[80vh] w-11/12 mx-auto flex flex-col md:flex-row items-center justify-center bg-base-100 mt-10">
            {/* Left: Form */}
            <div className="w-full md:w-1/2 p-8 md:p-16">
                <h2 className="text-3xl font-bold mb-6 text-center md:text-left">Welcome Back</h2>
                <form onSubmit={handleLogin} className="space-y-4">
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
                    <button type='submit' className="btn btn-primary w-full mt-4">Login</button>
                </form>

                <div className="divider">OR</div>

                <button
                    onClick={handleGoogleLogin}
                    className="btn btn-outline w-full"
                >
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5 mr-2" />
                    Continue with Google
                </button>

                <p className="text-sm mt-4 text-center">
                    Don't have an account?{' '}
                    <Link to="/register" className="link link-primary">
                        Register here
                    </Link>
                </p>
            </div>

            {/* Right: Lottie Animation */}
            <div className="w-3/4 md:w-1/2 h-[300px] md:h-screen">
                <Lottie animationData={login} loop={true}></Lottie>
            </div>
        </div>
    );
};

export default Login;
