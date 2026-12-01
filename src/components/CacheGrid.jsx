import { AccessStatus } from "../core/Constants.js";

export default function CacheGrid({
    title = "Cache State (4-Way BSA)",
    compact = false,
    snapshot,
    totalSteps,
    numSets,
    isPlaying,
    onTogglePlay,
}) {
    const grid =
        snapshot?.cacheGrid ??
        Array.from({ length: numSets }, () =>
            Array.from({ length: 4 }, () => ({
                valid: false,
                tag: null,
                blockNumber: null,
                lastUsed: 0,
            }))
        );

    return (
        <section
            className={`bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col min-h-0 ${
                compact ? "" : "h-full"
            }`}
        >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-shadow-grey-900 pb-2 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey">
                        {title}
                    </h2>
                    {snapshot && (
                        <span
                            className={`px-2 py-0.5 rounded text-[11px] font-bold whitespace-nowrap ${
                                snapshot.status === AccessStatus.HIT
                                    ? "bg-floral-white-400 text-shadow-grey"
                                    : "bg-oxblood text-floral-white"
                            }`}
                        >
                            Step {snapshot.step}/{totalSteps}: Blk {snapshot.blockNumber} — {snapshot.status}
                        </span>
                    )}
                </div>

                {onTogglePlay && (
                    <button
                        type="button"
                        onClick={onTogglePlay}
                        className="px-3 py-1 rounded bg-oxblood hover:bg-oxblood-400 text-floral-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                        {isPlaying ? "Pause Trace" : "Auto-Play"}
                    </button>
                )}
            </div>

            {/* Horizontal Scroll Wrapper */}
            <div className="flex-1 min-h-0 overflow-x-auto flex flex-col">
                <div className={`${compact ? "min-w-[460px]" : "min-w-[540px]"} flex-1 min-h-0 flex flex-col`}>
                    {/* Way Headers */}
                    <div
                        className={`grid ${
                            compact
                                ? "grid-cols-[58px_repeat(4,minmax(0,1fr))]"
                                : "grid-cols-[64px_repeat(4,minmax(0,1fr))]"
                        } gap-2 mb-2 text-[11px] font-bold text-shadow-grey-600 text-center shrink-0`}
                    >
                        <div className="text-left">Set</div>
                        <div>Way 0</div>
                        <div>Way 1</div>
                        <div>Way 2</div>
                        <div>Way 3</div>
                    </div>

                    {/* Cache Sets & 4 Ways */}
                    <div
                        className={`flex-1 min-h-0 overflow-y-auto space-y-2 pr-1 ${
                            compact ? "max-h-[340px]" : "max-h-[380px] lg:max-h-none"
                        }`}
                    >
                        {grid.map((setWays, setIdx) => (
                            <div
                                key={setIdx}
                                className={`grid ${
                                    compact
                                        ? "grid-cols-[58px_repeat(4,minmax(0,1fr))]"
                                        : "grid-cols-[64px_repeat(4,minmax(0,1fr))]"
                                } gap-2 items-center`}
                            >
                                <div className="text-xs font-mono font-bold text-shadow-grey bg-floral-white-600 border border-shadow-grey-900 rounded py-2.5 text-center whitespace-nowrap">
                                    Set {setIdx}
                                </div>

                                {setWays.map((slot, wayIdx) => {
                                    const isActive =
                                        snapshot &&
                                        snapshot.setIndex === setIdx &&
                                        snapshot.way === wayIdx;

                                    return (
                                        <div
                                            key={wayIdx}
                                            className={`rounded border p-2 text-xs transition-colors ${
                                                isActive
                                                    ? snapshot.status === AccessStatus.HIT
                                                        ? "border-floral-white-200 bg-floral-white-400/60"
                                                        : "border-oxblood bg-oxblood-900/70"
                                                    : slot.valid
                                                      ? "border-shadow-grey-800 bg-floral-white-900"
                                                      : "border-dashed border-shadow-grey-800 bg-floral-white-600/60 text-shadow-grey-700"
                                            }`}
                                        >
                                            {slot.valid ? (
                                                <div className="flex flex-col gap-0.5 whitespace-nowrap">
                                                    <div className="flex justify-between gap-2 font-bold text-shadow-grey">
                                                        <span>Blk {slot.blockNumber}</span>
                                                        <span className="text-[10px] font-mono text-shadow-grey-600">
                                                            V:1
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between gap-2 text-[11px] font-mono text-shadow-grey-600">
                                                        <span>Tag: {slot.tag}</span>
                                                        <span>t={slot.lastUsed}</span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="py-1.5 text-center font-mono text-[11px] whitespace-nowrap">
                                                    Empty (V:0)
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}