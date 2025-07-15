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

        createUser(email, password)
            .then(data => {
                const user = data.user;
                updateProfile(user, {
                    displayName: name
                })
                Swal.fire({
                    title: "Success!",
                    text: "Registration Successful!",
                    icon: "success"
                });
                form.reset();
            })
            .catch(error => {
                console.error('Error:', error);
            });
    };
    // Google Login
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

                <div className="divider">OR</div>

                <button
                    onClick={handleGoogleLogin}
                    className="btn btn-outline w-full"
                >
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5 mr-2" />
                    Continue with Google
                </button>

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
