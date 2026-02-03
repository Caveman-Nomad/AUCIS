"use client";
import { useEffect, useState, useRef } from "react";
import { Terminal, Cpu, Activity, ShieldAlert } from "lucide-react";

interface AgentLog {
    timestamp: string;
    stage: "SENSE" | "REASON" | "PLAN" | "ACT";
    message: string;
    details: string;
}

export function AgentActivityLog() {
    const [logs, setLogs] = useState<AgentLog[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Poll for logs every 2 seconds
    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const res = await fetch("http://localhost:8000/agent/activity");
                if (res.ok) {
                    const data = await res.json();
                    setLogs(data.logs); // Server returns newest first
                }
            } catch (e) {
                console.error("Agent link offline", e);
            }
        };

        const interval = setInterval(fetchLogs, 2000);
        fetchLogs();
        return () => clearInterval(interval);
    }, []);

    // Color coding for stages
    const getStageColor = (stage: string) => {
        switch (stage) {
            case "SENSE": return "text-blue-400";
            case "REASON": return "text-purple-400";
            case "PLAN": return "text-yellow-400";
            case "ACT": return "text-emerald-400";
            default: return "text-zinc-400";
        }
    };

    return (
        <div className="glass-panel rounded-xl overflow-hidden border border-emerald-500/30 flex flex-col h-[350px]">
            {/* Header */}
            <div className="p-3 border-b border-emerald-500/20 bg-emerald-950/20 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-emerald-500" />
                    <h3 className="text-sm font-mono text-emerald-400 tracking-wider">LIVE_AGENT_NEURAL_FEED</h3>
                </div>
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs text-emerald-600 font-mono">ONLINE</span>
                </div>
            </div>

            {/* Log Feed */}
            <div className="flex-1 overflow-y-auto p-4 bg-black/80 font-mono text-xs space-y-3" ref={scrollRef}>
                {logs.length === 0 && (
                    <div className="text-zinc-600 text-center animate-pulse mt-10">Waiting for neural activity...</div>
                )}
                {logs.map((log, i) => (
                    <div key={i} className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
                        <span className="text-zinc-600 shrink-0">[{log.timestamp}]</span>
                        <div className="flex-1">
                            <div>
                                <span className={`font-bold ${getStageColor(log.stage)}`}>[{log.stage}]</span>{" "}
                                <span className="text-zinc-300">{log.message}</span>
                            </div>
                            {log.details && (
                                <div className="text-zinc-500 pl-2 border-l border-zinc-800 ml-1 mt-1">
                                    {log.details}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer Status */}
            <div className="p-2 bg-emerald-950/30 border-t border-emerald-500/20 flex justify-between text-[10px] text-emerald-600 font-mono uppercase">
                <span>Core: ACTIVE</span>
                <span>Latency: 12ms</span>
                <span>Mem: 42%</span>
            </div>
        </div>
    );
}
