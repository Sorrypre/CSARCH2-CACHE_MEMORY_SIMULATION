import React from "react";
import { NavLink, Link } from "react-router";
import logo from "../assets/cacheSimLogoDark.png";

const NAV_ITEMS = [
    { path: "/about", label: "About" },
    { path: "/specs", label: "Specs" },
    { path: "/sim", label: "Sim" },
];

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-shadow-grey text-floral-white px-3 sm:px-6 py-2.5 sm:py-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-shadow-grey-400">
            {/* Left: Logo + Title */}
            <Link
                to="/"
                className="justify-self-start flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-xs font-bold tracking-wider uppercase text-floral-white-700 hover:text-oxblood-700 transition-colors"
            >
                <img
                    src={logo}
                    alt="Group 7 Logo"
                    className="h-5 sm:h-7 w-auto object-contain shrink-0"
                />
                <span className="leading-tight">Cache Simulator</span>
            </Link>

            {/* Center: Navigation Links */}
            <nav className="justify-self-center flex items-center gap-3 sm:gap-8 text-xs sm:text-sm font-medium">
                {NAV_ITEMS.map((tab) => (
                    <NavLink
                        key={tab.path}
                        to={tab.path}
                        className={({ isActive }) =>
                            `pb-0.5 transition-colors ${
                                isActive
                                    ? "text-oxblood-700 border-b-2 border-oxblood-700 font-semibold"
                                    : "text-floral-white-700 hover:text-floral-white"
                            }`
                        }
                    >
                        {tab.label}
                    </NavLink>
                ))}
            </nav>

            {/* Right: Group 7 */}
            <span className="justify-self-end text-[9px] sm:text-xs font-bold tracking-wider uppercase text-floral-white-700 whitespace-nowrap">
                Group 7
            </span>
        </header>
    );
}