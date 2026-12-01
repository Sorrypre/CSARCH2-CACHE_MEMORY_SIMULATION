import { useEffect, useRef } from "react";
import { AccessStatus } from "../core/Constants.js";

export default function TraceLog({
    title = "Trace Log",
    compact = false,
    snapshots,
    activeStep,
}) {
    const containerRef = useRef(null);
    const activeItemRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const activeItem = activeItemRef.current;
        if (!container || !activeItem) return;

        const targetTop =
            activeItem.offsetTop -
            container.clientHeight / 2 +
            activeItem.clientHeight / 2;

        container.scrollTo({
            top: Math.max(0, targetTop),
            behavior: "smooth",
        });
    }, [activeStep, snapshots.length]);

    return (
        <section
            className={`bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col min-h-0 ${
                compact ? "" : "h-full"
            }`}
        >
            <div className="flex items-center justify-between border-b border-shadow-grey-900 pb-2 mb-2 shrink-0">
                <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey">
                    {title}
                </h2>
                <span className="text-[11px] font-mono text-shadow-grey-600">
                    {snapshots.length} accesses
                </span>
            </div>

            <div
                ref={containerRef}
                className={`relative ${
                    compact ? "h-60" : "flex-1 min-h-0"
                } overflow-y-auto rounded border border-shadow-grey-900 bg-floral-white-900 p-2.5 font-mono text-xs space-y-1`}
            >
                {snapshots.length === 0 ? (
                    <p className="text-shadow-grey-700">
                        Run a simulation to view the memory trace log.
                    </p>
                ) : (
                    snapshots.map((item) => {
                        const isCurrent = item.step === activeStep;
                        return (
                            <div
                                key={item.step}
                                ref={isCurrent ? activeItemRef : null}
                                className={`px-2 py-1 rounded ${
                                    isCurrent
                                        ? "bg-shadow-grey text-floral-white font-semibold"
                                        : item.status === AccessStatus.HIT
                                          ? "text-shadow-grey-400"
                                          : "text-oxblood"
                                }`}
                            >
                                {item.logMessage}
                            </div>
                        );
                    })
                )}
            </div>
        </section>
    );
}