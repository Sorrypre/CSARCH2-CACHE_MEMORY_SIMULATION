import { useEffect, useState } from "react";
import { CacheSimulator } from "../core/CacheSimulator.js";
import { ReadPolicy, ReplacementPolicy } from "../core/Constants.js";
import {
    generateMidRepeatSequence,
    generateRandomSequence,
    generateSequentialSequence,
    parseCustomSequence,
} from "../core/SequenceGenerator.js";
import { calculateStats } from "../core/StatsCalculator.js";
import ConfigSidebar from "../components/ConfigSidebar.jsx";
import CacheGrid from "../components/CacheGrid.jsx";
import TraceLog from "../components/TraceLog.jsx";
import StatsPanel from "../components/StatsPanel.jsx";

export default function SimPage() {
    const [config, setConfig] = useState({
        numberOfBlocks: 16,
        blockSize: 16,
        replacementPolicy: ReplacementPolicy.LRU,
        readPolicy: ReadPolicy.NON_LOAD_THROUGH,
        testCase: "sequential",
        customSequence: "",
        viewMode: "final",
        speedMs: 400,
    });

    const [snapshots, setSnapshots] = useState([]);
    const [stats, setStats] = useState(null);
    const [stepIndex, setStepIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [sequenceError, setSequenceError] = useState("");

    const buildSequence = (cfg) => {
        if (cfg.testCase === "sequential") return generateSequentialSequence(cfg.numberOfBlocks);
        if (cfg.testCase === "mid-repeat") return generateMidRepeatSequence(cfg.numberOfBlocks);
        if (cfg.testCase === "custom") return parseCustomSequence(cfg.customSequence);
        return generateRandomSequence();
    };

    const handleRunSimulation = () => {
        setSequenceError("");
        let sequence;

        try {
            sequence = buildSequence(config);
        } catch (err) {
            setSequenceError(err.message);
            return;
        }

        const sim = new CacheSimulator(
            config.numberOfBlocks,
            config.blockSize,
            config.readPolicy,
            config.replacementPolicy
        );

        const runSnapshots = sim.run(sequence);
        const computedStats = calculateStats({
            cacheHits: sim.cache_hits,
            cacheMisses: sim.cache_misses,
            blockSize: config.blockSize,
            readPolicy: config.readPolicy,
        });

        setSnapshots(runSnapshots);
        setStats(computedStats);

        if (config.viewMode === "step") {
            setStepIndex(0);
            setIsPlaying(true);
        } else {
            setStepIndex(Math.max(0, runSnapshots.length - 1));
            setIsPlaying(false);
        }
    };

    const handleReset = () => {
        setSnapshots([]);
        setStats(null);
        setStepIndex(0);
        setIsPlaying(false);
        setSequenceError("");
    };

    // Step-by-step animation interval
    useEffect(() => {
        if (!isPlaying || config.viewMode !== "step" || snapshots.length === 0) return;

        const timer = setInterval(() => {
            setStepIndex((prev) => {
                if (prev >= snapshots.length - 1) {
                    setIsPlaying(false);
                    return prev;
                }
                return prev + 1;
            });
        }, config.speedMs);

        return () => clearInterval(timer);
    }, [isPlaying, config.viewMode, config.speedMs, snapshots.length]);

    const currentSnapshot =
        snapshots.length > 0
            ? config.viewMode === "final"
                ? snapshots[snapshots.length - 1]
                : snapshots[stepIndex]
            : null;

    return (
        <main className="max-w-7xl mx-auto w-full p-4 grid grid-cols-1 lg:grid-cols-[280px_1fr] items-start gap-4">
            {/* Left Sidebar */}
            <ConfigSidebar
                config={config}
                onChange={(updater) => {
                    setConfig(updater);
                    handleReset();
                }}
                onRun={handleRunSimulation}
                onPrevStep={() => {
                    setIsPlaying(false);
                    setStepIndex((i) => Math.max(0, i - 1));
                }}
                onNextStep={() => {
                    setIsPlaying(false);
                    setStepIndex((i) => Math.min(snapshots.length - 1, i + 1));
                }}
                onReset={handleReset}
                canStepPrev={stepIndex > 0}
                canStepNext={stepIndex < snapshots.length - 1}
                hasSnapshots={snapshots.length > 0}
                sequenceError={sequenceError}
            />

            {/* Right Workspace */}
            <div className="w-full lg:h-[calc(100vh-5rem)] grid grid-cols-1 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-4 min-h-0">
                {/* Top 1/2 */}
                <CacheGrid
                    snapshot={currentSnapshot}
                    totalSteps={snapshots.length}
                    numSets={config.numberOfBlocks / 4}
                    isPlaying={isPlaying}
                    onTogglePlay={
                        config.viewMode === "step" && snapshots.length > 0
                            ? () => setIsPlaying((p) => !p)
                            : null
                    }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-h-0">
                    <TraceLog snapshots={snapshots} activeStep={currentSnapshot?.step} />

                    <section className="bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col h-full min-h-0">
                        <div className="border-b border-shadow-grey-900 pb-2 mb-2 shrink-0">
                            <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey">
                                Statistics
                            </h2>
                        </div>
                        <div className="flex-1 min-h-0 overflow-y-auto rounded border border-shadow-grey-900 bg-floral-white-900 px-3 py-1">
                            <StatsPanel stats={stats} />
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}