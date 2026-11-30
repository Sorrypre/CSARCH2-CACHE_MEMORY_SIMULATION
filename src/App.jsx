import { useState } from "react";

export default function App() {
    const [page, setPage] = useState("sim"); // 'home' | 'about' | 'specs' | 'sim'

    return (
        <div className="min-h-screen flex flex-col bg-floral-white text-shadow-grey">
            {/* Top Navigation Bar */}
            <header className="relative bg-shadow-grey text-floral-white px-6 py-3 flex items-center justify-center border-b border-shadow-grey-400">
                <button
                    onClick={() => setPage("home")}
                    className="absolute left-6 text-xs font-bold tracking-wider uppercase text-floral-white-700 hover:text-oxblood-700 cursor-pointer"
                >
                    Group 7
                </button>

                <nav className="flex items-center gap-8 text-sm font-medium">
                    {[
                        { id: "about", label: "About" },
                        { id: "specs", label: "Specs" },
                        { id: "sim", label: "Sim" },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setPage(tab.id)}
                            className={`pb-0.5 transition-colors cursor-pointer ${
                                page === tab.id
                                    ? "text-oxblood-700 border-b-2 border-oxblood-700 font-semibold"
                                    : "text-floral-white-700 hover:text-floral-white"
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </header>

            {/* 1. low-fi-home_page */}
            {page === "home" && (
                <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
                    <h1 className="text-3xl sm:text-4xl font-bold text-shadow-grey pb-3 border-b-2 border-oxblood w-full max-w-md">
                        Cache Memory Simulator
                    </h1>
                    <p className="text-2xl font-medium text-shadow-grey mt-3">LRU vs MRU</p>
                    <p className="text-sm text-shadow-grey-600 mt-5 mb-6">
                        4-Way Block Set Associative
                    </p>
                    <button
                        onClick={() => setPage("sim")}
                        className="px-10 py-2.5 rounded bg-shadow-grey hover:bg-oxblood text-floral-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                        Start
                    </button>
                </main>
            )}

            {/* 2. low-fi-about_page */}
            {page === "about" && (
                <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-10 space-y-16">
                    {/* Section 1: Who We Are */}
                    <section className="text-center">
                        <h2 className="text-xl font-bold tracking-wide text-shadow-grey mb-8">
                            WHO WE ARE?
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto">
                            {["Person 1", "Person 2", "Person 3", "Person 4"].map((name, idx) => (
                                <div key={idx} className="flex flex-col items-center gap-3">
                                    <div className="w-24 h-24 rounded-full bg-shadow-grey-900 border-2 border-shadow-grey-700" />
                                    <span className="text-sm font-medium text-shadow-grey">{name}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Section 2: What Is This Project */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="h-52 rounded-lg bg-floral-white-800 border border-shadow-grey-900 flex items-center justify-center text-xs text-shadow-grey-700">
                            Diagram / Visual Placeholder
                        </div>
                        <div className="space-y-3">
                            <h3 className="text-lg font-bold text-shadow-grey">
                                WHAT IS THIS PROJECT?
                            </h3>
                            <p className="text-sm text-shadow-grey-600 leading-relaxed">
                                Project overview description goes here. Explain the 4-Way Block-Set
                                Associative cache simulator and how it compares LRU and MRU policies.
                            </p>
                        </div>
                    </section>

                    {/* Section 3: Why Are We Doing This */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="space-y-3 order-2 md:order-1">
                            <h3 className="text-lg font-bold text-shadow-grey">
                                WHY ARE WE DOING THIS?
                            </h3>
                            <p className="text-sm text-shadow-grey-600 leading-relaxed">
                                Purpose and CSARCH2 learning objectives description goes here.
                            </p>
                        </div>
                        <div className="h-52 rounded-lg bg-floral-white-800 border border-shadow-grey-900 flex items-center justify-center text-xs text-shadow-grey-700 order-1 md:order-2">
                            Diagram / Visual Placeholder
                        </div>
                    </section>
                </main>
            )}

            {/* 3. low-fi-specs_page */}
            {page === "specs" && (
                <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-10 flex flex-col items-center">
                    <h2 className="text-xl font-bold text-shadow-grey mb-6">
                        Project Specifications
                    </h2>
                    <div className="w-full min-h-[340px] rounded-lg bg-floral-white-800 border border-shadow-grey-900 p-6">
                        {/* Add specification details / parameters table here */}
                    </div>
                </main>
            )}

            {/* 4. low-fi-Cache_Sim1 */}
            {page === "sim" && (
                <main className="flex-1 max-w-7xl mx-auto w-full p-4 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4">
                    {/* Left Panel: Configuration */}
                    <aside className="bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col justify-between gap-4">
                        <div className="space-y-2.5">
                            <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey">
                                Configuration
                            </h2>

                            {[
                                "Cache Blocks (n)",
                                "Block Size (words)",
                                "Replacement Policy",
                                "Read Policy",
                                "Test Case Sequence",
                                "View Mode",
                                "Custom Input / Speed",
                            ].map((label) => (
                                <div key={label}>
                                    <label className="block text-[11px] font-medium text-shadow-grey-600 mb-1">
                                        {label}
                                    </label>
                                    <input
                                        type="text"
                                        readOnly
                                        placeholder={label}
                                        className="w-full h-8 rounded border border-shadow-grey-900 bg-floral-white-900 px-2.5 text-xs text-shadow-grey placeholder:text-shadow-grey-800 focus:border-oxblood focus:outline-none"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Bottom Control Buttons */}
                        <div className="space-y-2 pt-2">
                            <button
                                type="button"
                                className="w-full h-9 rounded bg-shadow-grey hover:bg-oxblood text-floral-white text-xs font-semibold transition-colors cursor-pointer"
                            >
                                Run Simulation
                            </button>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    className="h-8 rounded border border-shadow-grey-900 bg-floral-white-900 hover:bg-floral-white-600 text-xs font-medium text-shadow-grey cursor-pointer"
                                >
                                    Step
                                </button>
                                <button
                                    type="button"
                                    className="h-8 rounded border border-shadow-grey-900 bg-floral-white-900 hover:bg-floral-white-600 text-xs font-medium text-shadow-grey cursor-pointer"
                                >
                                    Reset
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Right Workspace */}
                    <div className="flex flex-col gap-4">
                        {/* Top Panel: Cache State (4-Way Grid) */}
                        <section className="bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4">
                            <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey mb-3">
                                Cache State
                            </h2>

                            <div className="space-y-2">
                                {[0, 1, 2, 3].map((setIdx) => (
                                    <div key={setIdx} className="grid grid-cols-4 gap-2.5">
                                        {[0, 1, 2, 3].map((wayIdx) => (
                                            <div
                                                key={wayIdx}
                                                className="h-11 rounded border border-shadow-grey-900 bg-floral-white-900 flex items-center justify-center text-xs font-mono text-shadow-grey-700"
                                            >
                                                Set {setIdx} • Way {wayIdx}
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Bottom Row: Trace Log & Statistics */}
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <section className="bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col min-h-[240px]">
                                <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey mb-2">
                                    Trace Log
                                </h2>
                                <div className="flex-1 rounded border border-shadow-grey-900 bg-floral-white-900 p-3 font-mono text-xs text-shadow-grey-700">
                                    {/* Render trace log lines here */}
                                </div>
                            </section>

                            <section className="bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col min-h-[240px]">
                                <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey mb-2">
                                    Statistics
                                </h2>
                                <div className="flex-1 rounded border border-shadow-grey-900 bg-floral-white-900 p-3 text-xs text-shadow-grey-700">
                                    {/* Render statistical outputs here */}
                                </div>
                            </section>
                        </div>
                    </div>
                </main>
            )}
        </div>
    );
}