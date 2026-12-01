export default function StatsPanel({ stats }) {
    if (!stats) {
        return (
            <div className="h-full flex items-center justify-center text-xs text-shadow-grey-700">
                Run a simulation to view statistics.
            </div>
        );
    }

    const hits = stats.cacheHits ?? 0;
    const misses = stats.cacheMisses ?? 0;
    const hitPercent = (stats.hitRate ?? 0) * 100;
    const missPercent = (stats.missRate ?? 0) * 100;

    const rows = [
        { label: "Total Accesses", value: stats.totalAccesses ?? 0 },
        { label: "Cache Hits", value: hits },
        { label: "Cache Misses", value: misses },
        { label: "Hit Rate", value: `${hitPercent.toFixed(2)}%` },
        { label: "Miss Rate", value: `${missPercent.toFixed(2)}\%` }, { label: "Miss Penalty", value: `${stats.missPenalty ?? 0} ns` },
        {
            label: "Average Memory Access Time",
            value: `${(stats.averageMemoryAccessTime ?? 0).toFixed(2)} ns`, }, { label: "Total Memory Access Time", value: `${(stats.totalMemoryAccessTime ?? 0).toFixed(2)} ns`,
        },
    ];

    const pieGradient =
        (stats.totalAccesses ?? 0) > 0
            ? `conic-gradient(var(--color-floral-white-300) 0% ${hitPercent}\%, var(--color-oxblood)${hitPercent}% 100%)`
            : `conic-gradient(var(--color-shadow-grey-900) 0% 100%)`;

    return (
        <div className="min-h-full flex flex-col divide-y divide-shadow-grey-900">
            {rows.map((row) => (
                <div key={row.label} className="flex items-center justify-between py-1.5 text-xs">
                    <span className="text-shadow-grey-600 font-medium">{row.label}</span>
                    <span className="font-mono font-bold text-shadow-grey">{row.value}</span>
                </div>
            ))}

            {/* Hit vs. Miss Pie Chart & Stacked Legend */}
            <div className="flex-1 flex items-center justify-center gap-6 pt-1.5 pb-1">
                <div
                    role="img"
                    aria-label={`Cache Hits ${hitPercent.toFixed(2)}%, Cache Misses ${missPercent.toFixed(2)}%`}
                    style={{ background: pieGradient }}
                    className="w-[72px] h-[72px] rounded-full border border-shadow-grey-800 shrink-0"
                />

                <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-xs bg-floral-white-300 border border-shadow-grey-800 shrink-0" />
                        <div>
                            <p className="font-semibold text-shadow-grey leading-tight">Cache Hits</p>
                            <p className="font-mono text-[11px] text-shadow-grey-600">
                                {hits} ({hitPercent.toFixed(2)}%)
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-xs bg-oxblood border border-shadow-grey-800 shrink-0" />
                        <div>
                            <p className="font-semibold text-shadow-grey leading-tight">Cache Misses</p>
                            <p className="font-mono text-[11px] text-shadow-grey-600">
                                {misses} ({missPercent.toFixed(2)}%)
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );;
}