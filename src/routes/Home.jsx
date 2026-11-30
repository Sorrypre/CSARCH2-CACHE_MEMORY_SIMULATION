import React from "react";
import { Link } from "react-router";

export default function HomePage() {
    return (
        <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-5xl sm:text-7xl font-extrabold text-shadow-grey pb-4 border-b-4 border-oxblood w-full max-w-3xl">
                Cache Memory Simulator
            </h1>
            <p className="text-3xl sm:text-4xl font-bold text-shadow-grey mt-5">LRU vs MRU</p>
            <p className="text-lg sm:text-xl font-semibold text-shadow-grey-600 mt-6 mb-10">
                4-Way Block Set Associative
            </p>
            <Link
                to="/sim"
                className="btn-pulse px-16 py-4 rounded-lg bg-shadow-grey hover:bg-oxblood text-floral-white text-xl font-bold transition-colors"
            >
                Start
            </Link>
        </main>
    );
}