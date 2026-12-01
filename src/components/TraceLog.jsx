import { AccessStatus } from "../core/Constants.js";

export default function TraceLog({ snapshots, activeStep }) {
    return (
        <section className="bg-floral-white-800 border border-shadow-grey-900 rounded-lg p-4 flex flex-col h-full min-h-0">
            <div className="flex items-center justify-between border-b border-shadow-grey-900 pb-2 mb-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-shadow-grey">
                    Trace Log
                </h2>
                <span className="text-[11px] font-mono text-shadow-grey-600">
          {snapshots.length} accesses
        </span>
            </div>

            <div className="flex-1 overflow-y-auto rounded border border-shadow-grey-900 bg-floral-white-900 p-2.5 font-mono text-xs space-y-1">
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