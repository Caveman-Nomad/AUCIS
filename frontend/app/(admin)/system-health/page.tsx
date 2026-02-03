"use client";
import { Activity, Cpu, HardDrive, Server, Zap } from "lucide-react";

export default function SystemHealthPage() {
    return (
        <div className="h-full flex flex-col gap-6">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-light text-white">System Health</h2>
                    <p className="text-zinc-500">Real-time Infrastructure Monitoring</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                    <span className="text-emerald-500 font-mono text-sm">ALL SYSTEMS OPERATIONAL</span>
                </div>
            </header>

            {/* Main Metrics Grid */}
            <div className="grid grid-cols-3 gap-6">
                <MetricCard
                    title="CPU Load"
                    value="12%"
                    sub="24 Cores Active"
                    icon={<Cpu className="w-5 h-5 text-blue-500" />}
                    graph={[10, 15, 12, 11, 13, 12, 12]}
                />
                <MetricCard
                    title="Memory Usage"
                    value="4.2 GB"
                    sub="/ 64 GB Total"
                    icon={<HardDrive className="w-5 h-5 text-purple-500" />}
                    graph={[40, 41, 42, 42, 41, 42, 42]}
                    color="purple"
                />
                <MetricCard
                    title="AI Inference Latency"
                    value="42ms"
                    sub="YOLOv8 Small Model"
                    icon={<Zap className="w-5 h-5 text-yellow-500" />}
                    graph={[20, 25, 60, 45, 42, 42, 41]}
                    color="yellow"
                />
            </div>

            <div className="grid grid-cols-2 gap-6 flex-1">
                {/* Node Status */}
                <div className="glass-panel p-6 rounded-xl overflow-hidden flex flex-col">
                    <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                        <Server className="w-5 h-5 text-zinc-400" />
                        Cluster Status
                    </h3>
                    <div className="space-y-3">
                        <NodeRow name="Processing-Node-01" status="Online" load="14%" />
                        <NodeRow name="Processing-Node-02" status="Online" load="12%" />
                        <NodeRow name="Ingestion-Gateway" status="Online" load="45%" />
                        <NodeRow name="Database-Shard-A" status="Online" load="22%" />
                        <NodeRow name="Database-Shard-B" status="Online" load="21%" />
                    </div>
                </div>

                {/* AI Model Health */}
                <div className="glass-panel p-6 rounded-xl overflow-hidden flex flex-col">
                    <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-zinc-400" />
                        AI Model Performance
                    </h3>
                    <div className="space-y-6">
                        <PerformanceBar label="Garbage Detection" accuracy={98.2} />
                        <PerformanceBar label="Bin Overflow" accuracy={94.5} />
                        <PerformanceBar label="Construction Debris" accuracy={89.1} />
                        <PerformanceBar label="Predictive Risk" accuracy={76.4} />
                    </div>
                </div>
            </div>
        </div>
    );
}

function MetricCard({ title, value, sub, icon, graph, color = "blue" }: any) {
    return (
        <div className="glass-panel p-6 rounded-xl flex flex-col justify-between h-48 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10">
                {/* Simulated Graph */}
                <div className="flex items-end gap-1 h-24">
                    {graph.map((h: number, i: number) => (
                        <div key={i} className={`w-8 bg-${color}-500`} style={{ height: `${h}%` }} />
                    ))}
                </div>
            </div>

            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-zinc-900 rounded-lg">{icon}</div>
                    <span className="text-zinc-400 font-medium">{title}</span>
                </div>
                <div className="text-4xl font-bold text-white mb-1">{value}</div>
                <div className="text-zinc-500 text-sm font-mono">{sub}</div>
            </div>
        </div>
    )
}

function NodeRow({ name, status, load }: any) {
    return (
        <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-lg border border-zinc-800">
            <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <span className="text-zinc-300 font-mono text-sm">{name}</span>
            </div>
            <div className="text-zinc-500 text-xs">Load: <span className="text-zinc-300">{load}</span></div>
        </div>
    )
}

function PerformanceBar({ label, accuracy }: any) {
    return (
        <div>
            <div className="flex justify-between mb-1 text-sm">
                <span className="text-zinc-400">{label}</span>
                <span className="text-white font-bold">{accuracy}%</span>
            </div>
            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-600 to-emerald-500" style={{ width: `${accuracy}%` }} />
            </div>
        </div>
    )
}
