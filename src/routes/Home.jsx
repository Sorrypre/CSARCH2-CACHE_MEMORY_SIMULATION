import React from "react";
import { Link } from "react-router";

export default function HomePage() {
    return (
        <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-shadow-grey pb-3 border-b-2 border-oxblood w-full max-w-md">
                Cache Memory Simulator
            </h1>
            <p className="text-2xl font-medium text-shadow-grey mt-3">LRU vs MRU</p>
            <p className="text-sm text-shadow-grey-600 mt-5 mb-6">
                4-Way Block Set Associative
            </p>
            <Link
                to="/sim"
                className="px-10 py-2.5 rounded bg-shadow-grey hover:bg-oxblood text-floral-white text-sm font-semibold transition-colors"
            >
                Start
            </Link>
        </main>
    );
}