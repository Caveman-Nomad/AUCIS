"use client";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Truck, Trash2, AlertOctagon } from "lucide-react";

interface Action {
    id: string;
    type: string;
    location: string;
    team: string;
    time: string;
}

export function ActionTimeline({ actions }: { actions: Action[] }) {
    return (
        <div className="glass-panel p-6 rounded-xl h-full flex flex-col">
            <h3 className="text-sm font-medium text-zinc-400 mb-4 flex items-center gap-2">
                <Truck className="w-4 h-4 text-blue-400" />
                AUTONOMOUS ACTIONS
            </h3>

            <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence>
                    {actions.length === 0 && (
                        <div className="text-zinc-600 text-sm italic">Waiting for system decisions...</div>
                    )}
                    {actions.map((action) => (
                        <motion.div
                            key={action.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            className="relative pl-6 pb-4 border-l border-zinc-800 last:border-0"
                        >
                            <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-black" />
                            <div className="flex flex-col gap-1">
                                <span className="text-xs font-mono text-zinc-500">{action.time}</span>
                                <span className="text-sm font-medium text-zinc-200">
                                    <span className="text-blue-400">DISPATCHED</span> {action.team}
                                </span>
                                <span className="text-xs text-zinc-400 truncate">Target: {action.location}</span>
                                <div className="mt-2 text-xs bg-blue-500/10 text-blue-400 px-2 py-1 rounded inline-block w-fit">
                                    Autonomy Lvl 5 (Zero Touch)
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
