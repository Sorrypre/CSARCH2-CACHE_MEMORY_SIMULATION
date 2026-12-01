import {
    MAIN_MEMORY_BLOCKS,
    MAX_CACHE_BLOCKS,
    ReadPolicy,
    ReplacementPolicy,
} from "../core/Constants.js";

const CACHE_BLOCK_SIZES = [4, 8, 16, 32, 64, 128, 256, 512].filter((n) => n <= MAX_CACHE_BLOCKS);
const BLOCK_SIZES = [2, 4, 8, 16, 32, 64];

export default function ConfigSidebar({
    config,
    onChange,
    onRun,
    onPrevStep,
    onNextStep,
    onReset,
    canStepPrev,
    canStepNext,
    hasSnapshots,
    sequenceError,
}) {
    const updateField = (field, value) => {
        onChange((prev) => ({ ...prev, [field]: value }));
    };

    return (
        <aside className="self-start bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col gap-4">
            <div className="space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey border-b border-shadow-grey-900 pb-2">
                    Configuration
                </h2>

                {/* Select Cache Blocks */}
                <div>
                    <label className="block text-[11px] font-medium text-shadow-grey-600 mb-1">
                        Cache Blocks (n, power of 2)
                    </label>
                    <select
                        value={config.numberOfBlocks}
                        onChange={(e) =>
                            onChange((prev) => ({
                                ...prev,
                                numberOfBlocks: Number(e.target.value),
                            }))
                        }
                        className="w-full h-8 rounded border border-shadow-grey-900 bg-floral-white-900 px-2.5 text-xs text-shadow-grey focus:border-oxblood focus:outline-none"
                    >
                        {CACHE_BLOCK_SIZES.map((v) => (
                            <option key={v} value={v}>
                                {v}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Select Block Size */}
                <div>
                    <label className="block text-[11px] font-medium text-shadow-grey-600 mb-1">
                        Block Size (words, power of 2)
                    </label>
                    <select
                        value={config.blockSize}
                        onChange={(e) => updateField("blockSize", Number(e.target.value))}
                        className="w-full h-8 rounded border border-shadow-grey-900 bg-floral-white-900 px-2.5 text-xs text-shadow-grey focus:border-oxblood focus:outline-none"
                    >
                        {BLOCK_SIZES.map((v) => (
                            <option key={v} value={v}>
                                {v} words
                            </option>
                        ))}
                    </select>

                    {/* Select Replacement Policy */}
                    <div>
                        <label
                            className={`block text-[11px] font-medium text-shadow-grey-600 mb-1 mt-2 ${
                                config.compareSideBySide ? "opacity-50" : ""
                            }`}
                        >
                            Replacement Policy
                        </label>
                        <select
                            value={config.replacementPolicy}
                            onChange={(e) => updateField("replacementPolicy", e.target.value)}
                            disabled={config.compareSideBySide}
                            className="w-full h-8 rounded border border-shadow-grey-900 bg-floral-white-900 px-2.5 text-xs text-shadow-grey disabled:opacity-50 disabled:cursor-not-allowed focus:border-oxblood focus:outline-none"
                        >
                            <option value={ReplacementPolicy.LRU}>LRU</option>
                            <option value={ReplacementPolicy.MRU}>MRU</option>
                        </select>

                        {/* Side-by-Side Comparison Toggle */}
                        <label className="mt-2 flex items-center gap-2 text-[11px] font-medium text-shadow-grey-600 cursor-pointer select-none">
                            <input
                                type="checkbox"
                                checked={Boolean(config.compareSideBySide)}
                                onChange={(e) =>
                                    updateField("compareSideBySide", e.target.checked)
                                }
                                className="h-3.5 w-3.5 rounded border-shadow-grey-900 accent-oxblood cursor-pointer"
                            />
                            <span>Compare Side-by-Side Replacement Policy</span>
                        </label>
                    </div>

                    {/* Select Read Policy */}
                    <div>
                        <label className="block text-[11px] font-medium text-shadow-grey-600 mb-1 mt-2">
                            Read Policy
                        </label>
                        <select
                            value={config.readPolicy}
                            onChange={(e) => updateField("readPolicy", e.target.value)}
                            className="w-full h-8 rounded border border-shadow-grey-900 bg-floral-white-900 px-2.5 text-xs text-shadow-grey focus:border-oxblood focus:outline-none"
                        >
                            <option value={ReadPolicy.LOAD_THROUGH}>Load Through</option>
                            <option value={ReadPolicy.NON_LOAD_THROUGH}>Non Load Through</option>
                        </select>
                    </div>

                    {/* Select Test Case Sequence */}
                    <div>
                        <label className="block text-[11px] font-medium text-shadow-grey-600 mb-1 mt-2">
                            Test Case Sequence
                        </label>
                        <select
                            value={config.testCase}
                            onChange={(e) => updateField("testCase", e.target.value)}
                            className="w-full h-8 rounded border border-shadow-grey-900 bg-floral-white-900 px-2.5 text-xs text-shadow-grey focus:border-oxblood focus:outline-none"
                        >
                            <option value="sequential">Sequential (2n × 2)</option>
                            <option value="mid-repeat">Mid-repeat Blocks</option>
                            <option value="random">Random (64 accesses)</option>
                            <option value="custom">Custom Sequence</option>
                        </select>
                    </div>

                    {/* Custom Sequence Input */}
                    <div className="mt-2">
                        <label
                            className={`block text-[11px] font-medium text-shadow-grey-600 mb-1 ${
                                config.testCase !== "custom" ? "opacity-50" : ""
                            }`}
                        >
                            Custom Block Sequence (0–{MAIN_MEMORY_BLOCKS - 1}, comma-separated)
                        </label>
                        <input
                            type="text"
                            value={config.customSequence ?? ""}
                            onChange={(e) => updateField("customSequence", e.target.value)}
                            disabled={config.testCase !== "custom"}
                            placeholder="e.g. 0, 4, 8, 0, 12, 4"
                            className="w-full h-8 rounded border border-shadow-grey-900 bg-floral-white-900 px-2.5 text-xs text-shadow-grey placeholder:text-shadow-grey-400 disabled:opacity-50 disabled:cursor-not-allowed focus:border-oxblood focus:outline-none"
                        />
                        {config.testCase === "custom" && sequenceError && (
                            <p className="mt-1 text-[11px] text-oxblood">{sequenceError}</p>
                        )}
                    </div>

                    {/* Select View Mode */}
                    <div>
                        <label className="block text-[11px] font-medium text-shadow-grey-600 mb-1 mt-2">
                            View Mode
                        </label>
                        <select
                            value={config.viewMode}
                            onChange={(e) => updateField("viewMode", e.target.value)}
                            className="w-full h-8 rounded border border-shadow-grey-900 bg-floral-white-900 px-2.5 text-xs text-shadow-grey focus:border-oxblood focus:outline-none"
                        >
                            <option value="final">Final Memory Snapshot</option>
                            <option value="step">Step-by-Step Animated Trace</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-[11px] font-medium text-shadow-grey-600 mb-1 mt-2">
                            Animation Speed
                        </label>
                        <select
                            value={config.speedMs}
                            onChange={(e) => updateField("speedMs", Number(e.target.value))}
                            disabled={config.viewMode !== "step"}
                            className="w-full h-8 rounded border border-shadow-grey-900 bg-floral-white-900 px-2.5 text-xs text-shadow-grey disabled:opacity-50 focus:border-oxblood focus:outline-none"
                        >
                            <option value={800}>Slow (0.8s / step)</option>
                            <option value={400}>Normal (0.4s / step)</option>
                            <option value={150}>Fast (0.15s / step)</option>
                        </select>
                    </div>
                </div>

                {/* Bottom Control Buttons */}
                <div className="space-y-2 pt-2 border-t border-shadow-grey-900">
                    <button
                        type="button"
                        onClick={onRun}
                        className="w-full h-9 rounded bg-shadow-grey hover:bg-oxblood text-floral-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                        Run Simulation
                    </button>

                    {config.viewMode === "step" && hasSnapshots && (
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={onPrevStep}
                                disabled={!canStepPrev}
                                className="h-8 rounded border border-shadow-grey-900 bg-floral-white-900 hover:bg-floral-white-600 disabled:opacity-40 text-xs font-medium text-shadow-grey cursor-pointer"
                            >
                                Prev Step
                            </button>
                            <button
                                type="button"
                                onClick={onNextStep}
                                disabled={!canStepNext}
                                className="h-8 rounded border border-shadow-grey-900 bg-floral-white-900 hover:bg-floral-white-600 disabled:opacity-40 text-xs font-medium text-shadow-grey cursor-pointer"
                            >
                                Next Step
                            </button>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={onReset}
                        className="w-full h-8 rounded border border-shadow-grey-900 bg-floral-white-900 hover:bg-floral-white-600 text-xs font-medium text-shadow-grey cursor-pointer"
                    >
                        Reset
                    </button>
                </div>
            </div>
        </aside>
    );
}