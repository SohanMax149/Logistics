import React, { useState } from 'react';
import { FiMenu, FiPlusCircle, FiPackage, FiX } from "react-icons/fi";
import { FaTruck, FaClipboardList, FaUserAlt, FaTruckMoving } from "react-icons/fa";
import { GiSteeringWheel } from "react-icons/gi";
import { IoStatsChart } from "react-icons/io5";
import {adminNavbarStyles} from '../assets/adminStyles';
import { NavLink } from 'react-router-dom';

const AdminNavbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    
    return (
        <nav className={adminNavbarStyles.nav}>
            <div className={adminNavbarStyles.container}>
                <div className={adminNavbarStyles.mainFlex}>
                    {/* LOGO */}
                    <div className={adminNavbarStyles.logoContainer}>
                        <div className={adminNavbarStyles.logoIconContainer}>
                            <FaTruck className={adminNavbarStyles.logoIcon} />
                            <h1 className={adminNavbarStyles.logoText}>
                                <span className={adminNavbarStyles.logoAccent}> LogiApp</span>
                            </h1>
                        </div>
                    </div>

                    {/* DESKTOP LINKS */}
                    <div className={adminNavbarStyles.desktopNavLinks}>

                        <NavLink to="/admin/drivers-management" className={adminNavbarStyles.navLink}>
                            <GiSteeringWheel className="mr-3 text-lg" />
                            Drivers
                        </NavLink>

                        <NavLink to="/admin/vehicles-management" className={adminNavbarStyles.navLink}>
                            <FaTruckMoving className="mr-3 text-lg" />
                            Vehicles
                        </NavLink>

                        <NavLink to="/" className={adminNavbarStyles.navLink}>
                            <FaClipboardList className="mr-3 text-lg" />
                            Bookings
                        </NavLink>

                        <NavLink to="/admin/stats-overview" className={adminNavbarStyles.navLink}>
                            <IoStatsChart className="mr-3 text-lg" />
                            Stats Overview
                        </NavLink>
                    </div>

                    {/* MOBILE MENU BUTTON */}
                    <div className={adminNavbarStyles.mobileMenuButton}>
                        <button onClick={toggleMobileMenu} className={adminNavbarStyles.menuButton}>
                            {isMobileMenuOpen ? (
                                <FiX className="h-6 w-6" />
                            ) : (
                                <FiMenu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* MOBILE MENU */}
            <div className={`${adminNavbarStyles.mobileMenuContainer} ${isMobileMenuOpen ? "block" : "hidden"}`}>
                <div className="py-4">

                    <NavLink to='/admin/drivers-management' onClick={closeMobileMenu}
                        className={adminNavbarStyles.mobileNavLink} >
                        <GiSteeringWheel className="mr-4 text-xl" />
                        Drivers Management
                    </NavLink>

                    <NavLink to='/admin/vehicles-management' onClick={closeMobileMenu}
                        className={adminNavbarStyles.mobileNavLink} >
                        <FaTruckMoving className="mr-4 text-xl" />
                        Vehicles Management
                    </NavLink>

                    <NavLink to='/' onClick={closeMobileMenu}
                        className={adminNavbarStyles.mobileNavLink} >
                        <FaClipboardList className="mr-4 text-xl" />
                        Bookings Management
                    </NavLink>

                    <NavLink to='/admin/stats-overview' onClick={closeMobileMenu}
                        className={adminNavbarStyles.mobileNavLink} >
                        <IoStatsChart className="mr-4 text-xl" />
                        Stats Overview
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default AdminNavbar;