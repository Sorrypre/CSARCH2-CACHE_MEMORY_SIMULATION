import React from "react";
import FadeIn from "../components/FadeIn";

const ARCHITECTURE_PARAMS = [
    {
        parameter: "Cache Mapping",
        value: "4-Way Block-Set Associative (BSA)",
        notes: "Cache is divided into n / 4 sets, with 4 block frames (ways) per set.",
    },
    {
        parameter: "Replacement Policies",
        value: "LRU vs. MRU",
        notes: "Compares Least Recently Used against Most Recently Used eviction within each set.",
    },
    {
        parameter: "Main Memory Size",
        value: "1024 Blocks (Fixed)",
        notes: "Valid memory block addresses span indices 0 to 1023.",
    },
    {
        parameter: "Cache Blocks (n)",
        value: "Parameterized (Power of 2)",
        notes: "Minimum of 4 blocks; 16 or more blocks recommended.",
    },
    {
        parameter: "Block Size",
        value: "Parameterized (Power of 2)",
        notes: "Minimum of 2 words per block; 16 or more words recommended.",
    },
    {
        parameter: "Read Policy",
        value: "Non-load-through / Load-through",
        notes: "Determines whether a missed word is forwarded directly to the CPU or loaded into cache first.",
    },
];

const TEST_CASES = [
    {
        name: "1. Sequential Sequence",
        rule: "Access blocks 0 up to 2n − 1, then repeat the entire sequence twice (4n total accesses).",
        example: "n = 4 → 0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7",
    },
    {
        name: "2. Mid-Repeat Blocks",
        rule: "Access 0 to n − 1, repeat 0 to 2n − 1 twice, then reverse the entire pattern (10n total accesses).",
        example:
            "n = 4 → 0, 1, 2, 3, 0..7, 0..7, 3, 2, 1, 0, 7..0, 7..0",
    },
    {
        name: "3. Random Sequence",
        rule: "Generate 64 random block accesses uniformly distributed across the main memory address space.",
        example: "64 block indices randomly selected within range [0, 1023]",
    },
];

const OUTPUT_DELIVERABLES = [
    "Visual Cache State (4-Way Set × Way grid snapshot)",
    "Animation Mode Toggle (Step-by-step trace vs. Final snapshot)",
    "Complete Memory Access Text Trace Log",
    "Total Memory Access Count",
    "Cache Hit Count & Cache Miss Count",
    "Cache Hit Rate (%) & Cache Miss Rate (%)",
    "Total Memory Access Time & Average Memory Access Time (AMAT)",
];

export default function SpecsPage() {
    return (
        <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-10 space-y-8">
            {/* Header */}
            <div className="text-center">
                <h2 className="text-2xl font-bold text-shadow-grey inline-block pb-2 border-b-2 border-oxblood">
                    Machine 7: Project Specifications
                </h2>
                <p className="text-sm text-shadow-grey-600 mt-3">
                    4-Way Block-Set Associative Cache Memory Simulator (LRU vs. MRU)
                </p>
            </div>

            {/* Section 1: Architecture Parameters Table */}
            <FadeIn direction="left">
                <section className="rounded-lg bg-floral-white-800 border border-shadow-grey-900 p-6 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-shadow-grey">
                        Architecture Parameters
                    </h3>

                    <div className="overflow-x-auto rounded border border-shadow-grey-900 bg-floral-white-900">
                        <table className="w-full text-left border-collapse text-xs">
                            <thead>
                                <tr className="border-b border-shadow-grey-900 bg-shadow-grey text-floral-white">
                                    <th className="py-2.5 px-4 font-semibold">Parameter</th>
                                    <th className="py-2.5 px-4 font-semibold">Specification</th>
                                    <th className="py-2.5 px-4 font-semibold">Details</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-shadow-grey-900 text-shadow-grey">
                                {ARCHITECTURE_PARAMS.map((item) => (
                                    <tr key={item.parameter}>
                                        <td className="py-2.5 px-4 font-semibold whitespace-nowrap">
                                            {item.parameter}
                                        </td>
                                        <td className="py-2.5 px-4 font-mono text-oxblood-700 whitespace-nowrap">
                                            {item.value}
                                        </td>
                                        <td className="py-2.5 px-4 text-shadow-grey-600">
                                            {item.notes}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </FadeIn>

            {/* Section 2: Test Case Sequences */}
            <FadeIn direction="right">
                <section className="rounded-lg bg-floral-white-800 border border-shadow-grey-900 p-6 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-shadow-grey">
                        Supported Test Case Sequences
                    </h3>

                    <div className="grid grid-cols-1 gap-3">
                        {TEST_CASES.map((test) => (
                            <div
                                key={test.name}
                                className="rounded border border-shadow-grey-900 bg-floral-white-900 p-4 space-y-1.5"
                            >
                                <h4 className="text-sm font-bold text-shadow-grey">
                                    {test.name}
                                </h4>
                                <p className="text-xs text-shadow-grey-600 leading-relaxed">
                                    {test.rule}
                                </p>
                                <p className="text-xs font-mono text-shadow-grey-700 bg-floral-white-800 px-2.5 py-1.5 rounded border border-shadow-grey-900">
                                    {test.example}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </FadeIn>
        </main>
    );
}