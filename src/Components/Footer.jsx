import { Link } from 'react-router';
import logo from '../assets/logo.png';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-secondary text-white text-base-content py-10">
            <div className="container mx-auto flex flex-col items-center justify-center text-center gap-4">
                {/* Logo and Name */}
                <Link to="/" className="flex items-center gap-2 text-lg font-bold">
                    <img
                        src={logo} // Replace with your actual logo path
                        alt="Logo"
                        className="w-10 h-10"
                    />
                    <span className="text-white font-body text-2xl">AutoFleet</span>
                </Link>

                {/* Social Links */}
                <div className="flex gap-6 text-2xl">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                        <FaFacebook className="hover:text-primary transition" />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                        <FaTwitter className="hover:text-primary transition" />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                        <FaInstagram className="hover:text-primary transition" />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                        <FaLinkedin className="hover:text-primary transition" />
                    </a>
                </div>

                {/* Copyright */}
                <div className="text-sm">
                    &copy; {new Date().getFullYear()} AutoFleet. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
