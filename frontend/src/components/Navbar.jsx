import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaTruck } from 'react-icons/fa';
import { navbarStyles } from '../assets/dummyStyles';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false); // auth state
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const location = useLocation(); // tracks route changes
    const navigate = useNavigate();

    // Update auth state when component mounts or route changes
    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsAuthenticated(!!token);
    }, [location]);

    // Scroll effect
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userRole");
        setIsAuthenticated(false);
        navigate("/"); // redirect to home after logout
    };

    return (
        <nav className={`${navbarStyles.nav} ${scrolled ? navbarStyles.scrolledNav : navbarStyles.unscrolledNav}`}>
            <div className={navbarStyles.container}>
                <div className={navbarStyles.innerContainer}>
                    {/* Logo */}
                    <div className={navbarStyles.logo}>
                        <FaTruck className="text-orange-700 text-2xl" />
                        <span> LogiApp</span>
                    </div>

                    {/* Desktop Nav */}
                    <div className={navbarStyles.desktopNav}>
                        <NavLink to="/" className={({ isActive }) =>
                            `${navbarStyles.navItem} ${ isActive ? navbarStyles.activeNavItem : navbarStyles.inactiveNavItem }`}>
                            Home
                        </NavLink>

                        <NavLink to="/bookadriver" className={({ isActive }) =>
                            `${navbarStyles.navItem} ${ isActive ? navbarStyles.activeNavItem : navbarStyles.inactiveNavItem }`}>
                            Book a Driver
                        </NavLink>

                        <NavLink to="/trackyourdriver" className={({ isActive }) =>
                            `${navbarStyles.navItem} ${ isActive ? navbarStyles.activeNavItem : navbarStyles.inactiveNavItem }`}>
                            Track your Driver
                        </NavLink>

                        {/* Dropdown Menu */}
                        <div className="relative" onMouseEnter={() => setIsDropdownOpen(true)} onMouseLeave={(e) => {setTimeout(() => setIsDropdownOpen(false), 500); }}>
                            <button className={`${navbarStyles.navItem} ${navbarStyles.inactiveNavItem}`}>
                                Environment <span className="text-xs">▼</span>
                            </button>

                            {isDropdownOpen && (
                                <div className="absolute flex flex-col bg-white shadow-md rounded-md mt-2 min-w-[150px] z-20">
                                    <NavLink to="/safety" className="px-4 py-2 text-sm hover:bg-gray-100 text-gray-700">
                                        Safety
                                    </NavLink>
                                    <NavLink to="/sustainability" className="px-4 py-2 text-sm hover:bg-gray-100 text-gray-700">
                                        Sustainability
                                    </NavLink>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Desktop Auth Button */}
                    <div className="hidden md:flex items-center">
                        {isAuthenticated ? (
                            <button onClick={handleLogout} className={navbarStyles.logoutBtn}>
                                Logout
                            </button>
                        ) : (
                            <NavLink to="/login" className={navbarStyles.loginBtn}>
                                Login
                            </NavLink>
                        )}
                    </div>

                    {/* Mobile Hamburger */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(true)} className={navbarStyles.hamburger}>
                            <FaBars className="text-2xl" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className={navbarStyles.mobileOverlay}>
                    <div className={navbarStyles.mobilePanel}>
                        {/* Header */}
                        <div className={navbarStyles.mobileHeader}>
                            <span className="text-xl font-bold text-white">LogiApp</span>
                            <button onClick={() => setIsOpen(false)} className="text-slate-300">
                                <FaTimes className="text-2xl" />
                            </button>
                        </div>

                        {/* Links */}
                        <nav className={navbarStyles.mobileMenu}>
                            <NavLink to="/" onClick={() => setIsOpen(false)} className={navbarStyles.mobileItem}>Home</NavLink>
                            <NavLink to="/bookadriver" onClick={() => setIsOpen(false)} className={navbarStyles.mobileItem}>Book a Driver</NavLink>
                            <NavLink to="/trackyourdriver" onClick={() => setIsOpen(false)} className={navbarStyles.mobileItem}>Track your Driver</NavLink>
                            <NavLink to="/safety" onClick={() => setIsOpen(false)} className={navbarStyles.mobileItem}>Safety</NavLink>
                            <NavLink to="/sustainability" onClick={() => setIsOpen(false)} className={navbarStyles.mobileItem}>Sustainability</NavLink>

                            {/* Mobile Auth */}
                            {isAuthenticated ? (
                                <button onClick={() => { handleLogout(); setIsOpen(false); }} className={navbarStyles.mobileLogoutBtn}>
                                    Logout
                                </button>
                            ) : (
                                <NavLink to="/login" onClick={() => setIsOpen(false)} className={navbarStyles.mobileLoginBtn}>
                                    Login
                                </NavLink>
                            )}
                        </nav>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
