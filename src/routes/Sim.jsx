import React from "react";

const CONFIG_FIELDS = [
    "Cache Blocks (n)",
    "Block Size (words)",
    "Replacement Policy",
    "Read Policy",
    "Test Case Sequence",
    "View Mode",
    "Custom Input / Speed",
];

const SETS = [0, 1, 2, 3];
const WAYS = [0, 1, 2, 3];

export default function SimPage() {
    return (
        <main className="flex-1 max-w-7xl mx-auto w-full p-4 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4">
            {/* Left Panel: Configuration */}
            <aside className="bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey">
                        Configuration
                    </h2>

                    {CONFIG_FIELDS.map((label) => (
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
                        {SETS.map((setIdx) => (
                            <div key={setIdx} className="grid grid-cols-4 gap-2.5">
                                {WAYS.map((wayIdx) => (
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
    );
}