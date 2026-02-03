"use client";
import { Settings, Shield, Sliders, Bell } from "lucide-react";
import { useState } from "react";

export default function ConfigurationPage() {
    const [autonomyLevel, setAutonomyLevel] = useState("L5");

    return (
        <div className="h-full flex flex-col gap-6">
            <header className="flex justify-between items-end pb-6 border-b border-zinc-800">
                <div>
                    <h2 className="text-3xl font-light text-white">System Configuration</h2>
                    <p className="text-zinc-500">Manage Autonomy Levels & Operational Parameters</p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Autonomy Settings */}
                <div className="glass-panel p-6 rounded-xl">
                    <h3 className="text-lg font-medium text-white mb-6 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-blue-500" />
                        Autonomy Level
                    </h3>

                    <div className="space-y-4">
                        <div
                            onClick={() => setAutonomyLevel("L3")}
                            className={`p-4 rounded-lg border cursor-pointer transition ${autonomyLevel === 'L3' ? 'bg-blue-500/10 border-blue-500' : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'}`}
                        >
                            <div className="flex justify-between mb-1">
                                <span className={`font-bold ${autonomyLevel === 'L3' ? 'text-blue-400' : 'text-zinc-500'}`}>Level 3: Human-in-the-Loop</span>
                                {autonomyLevel === 'L3' && <span className="text-blue-500 text-xs font-bold">ACTIVE</span>}
                            </div>
                            <p className="text-sm text-zinc-500">AI proposes actions, Human approves dispatch.</p>
                        </div>

                        <div
                            onClick={() => setAutonomyLevel("L5")}
                            className={`p-4 rounded-lg border cursor-pointer transition ${autonomyLevel === 'L5' ? 'bg-emerald-500/10 border-emerald-500' : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'}`}
                        >
                            <div className="flex justify-between mb-1">
                                <span className={`font-bold ${autonomyLevel === 'L5' ? 'text-emerald-400' : 'text-zinc-500'}`}>Level 5: Full Autonomy</span>
                                {autonomyLevel === 'L5' && <span className="text-emerald-500 text-xs font-bold">ACTIVE</span>}
                            </div>
                            <p className="text-sm text-zinc-500">Zero-touch. AI Senses, Decides, and Acts automatically.</p>
                        </div>
                    </div>
                </div>

                {/* Thresholds */}
                <div className="glass-panel p-6 rounded-xl">
                    <h3 className="text-lg font-medium text-white mb-6 flex items-center gap-2">
                        <Sliders className="w-5 h-5 text-zinc-400" />
                        Detection Thresholds
                    </h3>

                    <div className="space-y-6">
                        <RangeControl label="Minimum Confidence Score" value="85%" />
                        <RangeControl label="Urgency Multiplier" value="1.2x" />
                        <RangeControl label="Max Auto-Dispatches / Hour" value="50" />

                        <div className="pt-4 border-t border-zinc-800">
                            <label className="flex items-center justify-between cursor-pointer">
                                <span className="text-zinc-300 font-medium">Night Mode Surveillance</span>
                                <div className="w-10 h-6 bg-emerald-500 rounded-full relative">
                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                                </div>
                            </label>
                            <p className="text-xs text-zinc-500 mt-2">Increase capabilities for low-light conditions.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function RangeControl({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <div className="flex justify-between mb-2">
                <span className="text-sm text-zinc-400">{label}</span>
                <span className="text-sm text-white font-mono">{value}</span>
            </div>
            <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-zinc-600 w-2/3" />
            </div>
        </div>
    )
}
