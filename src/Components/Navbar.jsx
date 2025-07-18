import React from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../assets/logo.png';
import { AuthContext } from '../provider/AuthProvider';
import Swal from 'sweetalert2';

const Navbar = () => {
    const { user, logOut, loading } = React.useContext(AuthContext);

    const handleLogout = () => {
        logOut()
            .then(() => {
                Swal.fire({
                    title: "Logout Successfully!",
                    text: "You have Successfully logged Out",
                    icon: "success"
                });
            })
            .catch(error => {
                console.log(error)
            })
    }

    const links = <>
        <li className='hover:text-primary'><NavLink to='/'>Home</NavLink></li>
        <li className='hover:text-primary'><NavLink to='/available-car'>Available Cars</NavLink></li>
        {
            user && <>
                <li className='hover:text-primary'><NavLink to='/add-car'>Add Car</NavLink></li>
                <li className='hover:text-primary'><NavLink to={`/my-cars/${user?.email}`}>My Cars</NavLink></li>
                <li className='hover:text-primary'><NavLink to={`/my-bookings/${user?.email}`}>My Bookings</NavLink></li>
            </>
        }
    </>

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[100px]">
                <span className="loading loading-spinner text-primary loading-lg"></span>
            </div>
        );
    }

    return (
        <div className="w-full">
            <div className="navbar bg-base-100 shadow-sm px-5 py-2">
                {/* Navbar Start */}
                <div className="navbar-start">
                    {/* Mobile Dropdown */}
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn px-2 btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>
                        <ul tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 font-body font-semibold text-secondary text-base">
                            {links}
                        </ul>
                    </div>
                    {/* Logo */}
                    <div className='flex items-center gap-2'>
                        <img className='w-[35px] md:w-[40px]' src={logo} alt="Logo" />
                        <h2 className="font-body text-primary font-bold text-xl md:text-2xl">
                            Auto<span className='text-secondary'>Fleet</span>
                        </h2>
                    </div>
                </div>

                {/* Navbar Center (Desktop Menu) */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 font-body font-semibold text-secondary text-base">
                        {links}
                    </ul>
                </div>

                {/* Navbar End */}
                <div className="navbar-end flex items-center gap-1 whitespace-nowrap">
                    {
                        user && user.photoURL && (
                            <div className="w-10 h-10 shrink-0">
                                <img
                                    src={user.photoURL}
                                    alt="User"
                                    className="rounded-full w-full h-full object-cover border border-primary"
                                    title={user.displayName || "User"}
                                />
                            </div>
                        )
                    }
                    {
                        user ? (
                            <button
                                onClick={handleLogout}
                                className='px-6 py-2 font-body text-white bg-primary font-bold rounded-lg hover:bg-opacity-90 transition-all duration-200'
                            >
                                Logout
                            </button>
                        ) : (
                            <Link to='/login'>
                                <button
                                    className='px-6 py-2 font-body text-white bg-primary font-bold rounded-lg hover:bg-opacity-90 transition-all duration-200'
                                >
                                    Login
                                </button>
                            </Link>
                        )
                    }
                </div>
            </div>
        </div>
    );
};

export default Navbar;
