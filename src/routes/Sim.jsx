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

const EMPTY_RESULT = { snapshots: [], stats: null };

export default function SimPage() {
    const [config, setConfig] = useState({
        numberOfBlocks: 16,
        blockSize: 16,
        replacementPolicy: ReplacementPolicy.LRU,
        compareSideBySide: false,
        readPolicy: ReadPolicy.NON_LOAD_THROUGH,
        testCase: "sequential",
        customSequence: "",
        viewMode: "final",
        speedMs: 400,
    });

    const [lruResult, setLruResult] = useState(EMPTY_RESULT);
    const [mruResult, setMruResult] = useState(EMPTY_RESULT);
    const [stepIndex, setStepIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [sequenceError, setSequenceError] = useState("");

    const buildSequence = (cfg) => {
        if (cfg.testCase === "sequential") return generateSequentialSequence(cfg.numberOfBlocks);
        if (cfg.testCase === "mid-repeat") return generateMidRepeatSequence(cfg.numberOfBlocks);
        if (cfg.testCase === "custom") return parseCustomSequence(cfg.customSequence);
        return generateRandomSequence();
    };

    const runPolicy = (sequence, replacementPolicy) => {
        const sim = new CacheSimulator(
            config.numberOfBlocks,
            config.blockSize,
            config.readPolicy,
            replacementPolicy
        );
        const snapshots = sim.run(sequence);
        const stats = calculateStats({
            cacheHits: sim.cache_hits,
            cacheMisses: sim.cache_misses,
            blockSize: config.blockSize,
            readPolicy: config.readPolicy,
        });
        return { snapshots, stats };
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

        const lru = runPolicy(sequence, ReplacementPolicy.LRU);
        const mru = runPolicy(sequence, ReplacementPolicy.MRU);

        setLruResult(lru);
        setMruResult(mru);

        if (config.viewMode === "step") {
            setStepIndex(0);
            setIsPlaying(true);
        } else {
            setStepIndex(Math.max(0, lru.snapshots.length - 1));
            setIsPlaying(false);
        }
    };

    const handleReset = () => {
        setLruResult(EMPTY_RESULT);
        setMruResult(EMPTY_RESULT);
        setStepIndex(0);
        setIsPlaying(false);
        setSequenceError("");
    };

    const totalSteps = lruResult.snapshots.length;

    useEffect(() => {
        if (!isPlaying || config.viewMode !== "step" || totalSteps === 0) return;

        const timer = setInterval(() => {
            setStepIndex((prev) => {
                if (prev >= totalSteps - 1) {
                    setIsPlaying(false);
                    return prev;
                }
                return prev + 1;
            });
        }, config.speedMs);

        return () => clearInterval(timer);
    }, [isPlaying, config.viewMode, config.speedMs, totalSteps]);

    const getSnapshot = (snapshots) =>
        snapshots.length > 0
            ? config.viewMode === "final"
                ? snapshots[snapshots.length - 1]
                : snapshots[stepIndex]
            : null;

    const lruSnapshot = getSnapshot(lruResult.snapshots);
    const mruSnapshot = getSnapshot(mruResult.snapshots);

    const activeResult =
        config.replacementPolicy === ReplacementPolicy.LRU ? lruResult : mruResult;
    const activeSnapshot = getSnapshot(activeResult.snapshots);

    const togglePlayHandler =
        config.viewMode === "step" && totalSteps > 0
            ? () => setIsPlaying((p) => !p)
            : null;

    return (
        <main
            className={`${
                config.compareSideBySide ? "max-w-screen-2xl" : "max-w-7xl"
            } mx-auto w-full p-4 grid grid-cols-1 lg:grid-cols-[280px_1fr] items-start gap-4`}
        >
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
                    setStepIndex((i) => Math.min(totalSteps - 1, i + 1));
                }}
                onReset={handleReset}
                canStepPrev={stepIndex > 0}
                canStepNext={stepIndex < totalSteps - 1}
                hasSnapshots={totalSteps > 0}
                sequenceError={sequenceError}
            />

            {/* Right Workspace */}
            {config.compareSideBySide ? (
                /* Side-by-Side Comparison View (LRU vs. MRU) */
                <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-4 min-w-0">
                    {/* LRU Column */}
                    <div className="flex flex-col gap-4 min-w-0">
                        <CacheGrid
                            title="LRU — Cache State (4-Way BSA)"
                            compact
                            snapshot={lruSnapshot}
                            totalSteps={totalSteps}
                            numSets={config.numberOfBlocks / 4}
                            isPlaying={isPlaying}
                            onTogglePlay={togglePlayHandler}
                        />

                        <TraceLog
                            title="LRU — Trace Log"
                            compact
                            snapshots={lruResult.snapshots}
                            activeStep={lruSnapshot?.step}
                        />

                        <section className="bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col min-h-0">
                            <div className="border-b border-shadow-grey-900 pb-2 mb-2 shrink-0">
                                <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey">
                                    LRU — Statistics
                                </h2>
                            </div>
                            <div className="rounded border border-shadow-grey-900 bg-floral-white-900 px-3 py-2">
                                <StatsPanel stats={lruResult.stats} />
                            </div>
                        </section>
                    </div>

                    {/* MRU Column */}
                    <div className="flex flex-col gap-4 min-w-0">
                        <CacheGrid
                            title="MRU — Cache State (4-Way BSA)"
                            compact
                            snapshot={mruSnapshot}
                            totalSteps={totalSteps}
                            numSets={config.numberOfBlocks / 4}
                            isPlaying={isPlaying}
                            onTogglePlay={togglePlayHandler}
                        />

                        <TraceLog
                            title="MRU — Trace Log"
                            compact
                            snapshots={mruResult.snapshots}
                            activeStep={mruSnapshot?.step}
                        />

                        <section className="bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col min-h-0">
                            <div className="border-b border-shadow-grey-900 pb-2 mb-2 shrink-0">
                                <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey">
                                    MRU — Statistics
                                </h2>
                            </div>
                            <div className="rounded border border-shadow-grey-900 bg-floral-white-900 px-3 py-2">
                                <StatsPanel stats={mruResult.stats} />
                            </div>
                        </section>
                    </div>
                </div>
            ) : (
                /* Single Replacement Policy View */
                <div className="w-full lg:h-[calc(100vh-5rem)] grid grid-cols-1 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-4 min-h-0">
                    <CacheGrid
                        title={`Cache State (4-Way BSA — ${config.replacementPolicy})`}
                        snapshot={activeSnapshot}
                        totalSteps={totalSteps}
                        numSets={config.numberOfBlocks / 4}
                        isPlaying={isPlaying}
                        onTogglePlay={togglePlayHandler}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-h-0">
                        <TraceLog
                            title={`Trace Log (${config.replacementPolicy})`}
                            snapshots={activeResult.snapshots}
                            activeStep={activeSnapshot?.step}
                        />

                        <section className="bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col h-full min-h-0">
                            <div className="border-b border-shadow-grey-900 pb-2 mb-2 shrink-0">
                                <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey">
                                    Statistics ({config.replacementPolicy})
                                </h2>
                            </div>
                            <div className="flex-1 min-h-0 overflow-y-auto rounded border border-shadow-grey-900 bg-floral-white-900 px-3 py-1">
                                <StatsPanel stats={activeResult.stats} />
                            </div>
                        </section>
                    </div>
                </div>
            )}
        </main>
    );
}