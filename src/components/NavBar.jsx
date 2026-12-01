import React from "react";
import { NavLink, Link } from "react-router";
import logo from "../assets/cacheSimLogoDark.png"

const NAV_ITEMS = [
    { path: "/about", label: "About" },
    { path: "/specs", label: "Specs" },
    { path: "/sim", label: "Sim" },
];

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-shadow-grey text-floral-white px-6 py-3 flex items-center justify-center border-b border-shadow-grey-400">
            <Link
                to="/"
                className="absolute left-6 text-xs font-bold tracking-wider uppercase text-floral-white-700 hover:text-oxblood-700 flex items-center gap-2"
            >
                <img
                    src={logo}
                    alt="Group 7 Logo"
                    className="h-7 w-auto object-contain"
                />
                Cache Simulator
            </Link>

            <nav className="flex items-center gap-8 text-sm font-medium">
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
            <span className="absolute right-6 text-xs font-bold tracking-wider uppercase text-floral-white-700">
                Group 7
            </span>
        </header>
    );
}