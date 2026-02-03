"use client";
import { AlertTriangle, Filter, Search, Download, ChevronDown, Check } from "lucide-react";
import { useState } from "react";

export default function IncidentIntelPage() {
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [statusFilter, setStatusFilter] = useState("All");

    const incidents = [
        { id: "INC-2024-001", type: "Garbage Pile", location: "Ward 4, Market St", status: "Resolved", confidence: 98, time: "10:42 AM" },
        { id: "INC-2024-002", type: "Overflowing Bin", location: "Sector 12, Park View", status: "Active", confidence: 85, time: "11:15 AM" },
        { id: "INC-2024-003", type: "Debris Dump", location: "Industrial Area B", status: "Active", confidence: 92, time: "11:20 AM" },
        { id: "INC-2024-004", type: "Garbage Pile", location: "School Lane", status: "Assigned", confidence: 99, time: "11:32 AM" },
        { id: "INC-2024-005", type: "Construction Waste", location: "Main Road 4", status: "Pending", confidence: 76, time: "11:45 AM" },
    ];

    const filteredIncidents = statusFilter === "All"
        ? incidents
        : incidents.filter(i => i.status === statusFilter);

    return (
        <div className="h-full flex flex-col gap-6" onClick={() => setIsFilterOpen(false)}>
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-light text-white">Incident Intelligence</h2>
                    <p className="text-zinc-500">Historical Analysis & Predictive Risk Scoring</p>
                </div>
                <div className="flex gap-2 relative">
                    <div className="relative">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsFilterOpen(!isFilterOpen);
                            }}
                            className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm transition ${isFilterOpen ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800'}`}
                        >
                            <Filter className="w-4 h-4" />
                            Filter: <span className="text-white font-medium">{statusFilter}</span>
                            <ChevronDown className="w-3 h-3 ml-1 opacity-50" />
                        </button>

                        {isFilterOpen && (
                            <div className="absolute right-0 top-full mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-xl shadow-xl z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                <div className="p-1">
                                    {["All", "Active", "Resolved", "Pending", "Assigned"].map((status) => (
                                        <button
                                            key={status}
                                            onClick={() => setStatusFilter(status)}
                                            className="w-full text-left px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 rounded-lg flex items-center justify-between group"
                                        >
                                            {status}
                                            {statusFilter === status && <Check className="w-4 h-4 text-emerald-500" />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-lg text-sm transition hover:bg-emerald-500/20">
                        <Download className="w-4 h-4" /> Export Report
                    </button>
                </div>
            </header>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4">
                <div className="glass-panel p-4 rounded-xl">
                    <div className="text-zinc-500 text-xs text-uppercase mb-1">Total Risks Detected</div>
                    <div className="text-2xl font-bold text-white">1,204</div>
                </div>
                <div className="glass-panel p-4 rounded-xl">
                    <div className="text-zinc-500 text-xs text-uppercase mb-1">Avg Resolution Time</div>
                    <div className="text-2xl font-bold text-white">42m</div>
                </div>
                <div className="glass-panel p-4 rounded-xl">
                    <div className="text-zinc-500 text-xs text-uppercase mb-1">False Positive Rate</div>
                    <div className="text-2xl font-bold text-white">0.4%</div>
                </div>
                <div className="glass-panel p-4 rounded-xl">
                    <div className="text-zinc-500 text-xs text-uppercase mb-1">High Risk Zones</div>
                    <div className="text-2xl font-bold text-red-400">3</div>
                </div>
            </div>

            {/* Main Table */}
            <div className="flex-1 glass-panel rounded-xl overflow-hidden flex flex-col">
                <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/30">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input placeholder="Search incidents..." className="bg-zinc-950 border border-zinc-800 rounded-md pl-9 pr-4 py-2 text-sm w-64 focus:outline-none focus:border-zinc-700" />
                    </div>
                    <div className="text-xs text-zinc-500">
                        Showing {filteredIncidents.length} of {incidents.length} records
                    </div>
                </div>

                <div className="overflow-auto flex-1">
                    <table className="w-full text-left text-sm text-zinc-400">
                        <thead className="text-xs uppercase bg-zinc-900/50 text-zinc-500 sticky top-0">
                            <tr>
                                <th className="px-6 py-3 font-medium">Incident ID</th>
                                <th className="px-6 py-3 font-medium">Type</th>
                                <th className="px-6 py-3 font-medium">Location</th>
                                <th className="px-6 py-3 font-medium">Confidence</th>
                                <th className="px-6 py-3 font-medium">Time</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800">
                            {filteredIncidents.length > 0 ? (
                                filteredIncidents.map((i) => (
                                    <tr key={i.id} className="hover:bg-zinc-900/50 transition">
                                        <td className="px-6 py-4 font-mono text-zinc-300">{i.id}</td>
                                        <td className="px-6 py-4 text-white flex items-center gap-2">
                                            {i.type === "Garbage Pile" && <AlertTriangle className="w-4 h-4 text-red-500" />}
                                            {i.type}
                                        </td>
                                        <td className="px-6 py-4">{i.location}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                                                    <div className="h-full bg-emerald-500" style={{ width: `${i.confidence}%` }} />
                                                </div>
                                                <span className="text-xs">{i.confidence}%</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs">{i.time}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium 
                                        ${i.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-400' :
                                                    i.status === 'Active' ? 'bg-red-500/10 text-red-400' :
                                                        'bg-blue-500/10 text-blue-400'}`}>
                                                {i.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-zinc-500">
                                        No incidents found matching filter "{statusFilter}"
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
