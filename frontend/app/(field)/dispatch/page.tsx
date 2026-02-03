"use client";
import {
    Radio,
    MapPin,
    Navigation,
    CheckCircle,
    Clock,
    AlertTriangle,
    ChevronRight,
    Truck,
    Phone
} from "lucide-react";
import { useState, useEffect } from "react";

// Mock Data for Dispatch Jobs
const initialJobs = [
    {
        id: "JOB-8821",
        priority: "HIGH",
        type: "Garbage Pile",
        location: "Ward 4, Market St",
        distance: "1.2 km",
        timeReported: "10 min ago",
        status: "PENDING",
        lat: 23.0225, lm: 72.5714
    },
    {
        id: "JOB-8824",
        priority: "MEDIUM",
        type: "Overflowing Bin",
        location: "Sector 12, Park View",
        distance: "3.5 km",
        timeReported: "25 min ago",
        status: "PENDING",
        lat: 23.2156, lm: 72.6369
    },
    {
        id: "JOB-8819",
        priority: "LOW",
        type: "Debris Dump",
        location: "Industrial Area B",
        distance: "5.0 km",
        timeReported: "1h ago",
        status: "IN_PROGRESS",
        lat: 23.0338, lm: 72.5850
    },
];

export default function DispatchPage() {
    const [jobs, setJobs] = useState(initialJobs);
    const [selectedJob, setSelectedJob] = useState<typeof initialJobs[0] | null>(initialJobs[0]);

    // Poll for real jobs from the backend (Triggered by Manual Upload)
    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await fetch("http://localhost:8000/dispatch/jobs");
                if (res.ok) {
                    const data = await res.json();
                    if (data.jobs && data.jobs.length > 0) {
                        // Merge backend jobs with initial mock jobs, avoiding duplicates if logic permitted
                        // For simplicity, just unshift them nicely
                        setJobs(prev => {
                            // Simple dedupe by ID or just pre-pend
                            const existingIds = new Set(prev.map(j => j.id));
                            const newJobs = data.jobs.filter((j: any) => !existingIds.has(j.id));
                            return [...newJobs, ...prev];
                        });
                    }
                }
            } catch (e) {
                console.error("Dispatch poll error", e);
            }
        };

        const interval = setInterval(fetchJobs, 2000);
        fetchJobs();
        return () => clearInterval(interval);
    }, []);

    const handleStatusUpdate = (id: string, newStatus: string) => {
        setJobs(jobs.map(j => j.id === id ? { ...j, status: newStatus } : j));
        if (selectedJob && selectedJob.id === id) {
            setSelectedJob({ ...selectedJob, status: newStatus });
        }
    };

    return (
        <div className="h-full flex flex-col gap-6">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-light text-white flex items-center gap-3">
                        <Radio className="w-8 h-8 text-orange-500 animate-pulse" />
                        Dispatch Operations
                    </h2>
                    <p className="text-zinc-500">Field Unit Coordination & Task Assignment</p>
                </div>
                <div className="flex gap-4 items-center">
                    <div className="px-4 py-2 bg-zinc-900 rounded-lg border border-zinc-800 flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-sm font-mono text-zinc-400">UNIT-ALPHA: <span className="text-white">ONLINE</span></span>
                    </div>
                </div>
            </header>

            <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
                {/* LEFT: Job Queue */}
                <div className="col-span-5 flex flex-col bg-zinc-900/30 border border-zinc-800 rounded-xl overflow-hidden backdrop-blur-sm">
                    <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex justify-between items-center">
                        <h3 className="font-medium text-zinc-300">Live Job Queue</h3>
                        <span className="bg-orange-500/10 text-orange-500 text-xs px-2 py-1 rounded font-mono">
                            {jobs.filter(j => j.status === 'PENDING').length} PENDING
                        </span>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {jobs.map(job => (
                            <div
                                key={job.id}
                                onClick={() => setSelectedJob(job)}
                                className={`p-4 rounded-lg border cursor-pointer transition-all hover:bg-zinc-800/50 ${selectedJob?.id === job.id
                                    ? 'bg-zinc-800 border-zinc-600 ring-1 ring-zinc-500'
                                    : 'bg-zinc-900/50 border-zinc-800/50'
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2 h-2 rounded-full ${job.priority === 'HIGH' ? 'bg-red-500' :
                                            job.priority === 'MEDIUM' ? 'bg-orange-500' : 'bg-blue-500'
                                            }`} />
                                        <span className="font-mono text-xs text-zinc-500">{job.id}</span>
                                    </div>
                                    <span className="text-xs text-zinc-500">{job.timeReported}</span>
                                </div>
                                <h4 className="font-medium text-zinc-100 flex items-center gap-2">
                                    {job.type}
                                </h4>
                                <div className="flex items-center gap-1 text-sm text-zinc-400 mt-1">
                                    <MapPin className="w-3 h-3" />
                                    {job.location}
                                </div>
                                <div className="mt-3 flex items-center justify-between">
                                    <span className={`text-xs px-2 py-0.5 rounded border ${job.status === 'PENDING' ? 'bg-red-500/10 border-red-500/20 text-red-500' :
                                        job.status === 'IN_PROGRESS' ? 'bg-blue-500/10 border-blue-500/20 text-blue-500' :
                                            'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                                        }`}>
                                        {job.status.replace('_', ' ')}
                                    </span>
                                    <span className="text-xs font-mono text-zinc-600">{job.distance} away</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT: Selected Job Action Center */}
                <div className="col-span-7 flex flex-col gap-6">
                    {/* Map Simulation Panel */}
                    <div className="flex-1 bg-zinc-900 rounded-xl overflow-hidden relative group border border-zinc-800">
                        {/* Placeholder Map Background - using the clean dark map aesthetic */}
                        <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/72.5714,23.0225,12,0/800x600?access_token=Pk')] bg-cover bg-center opacity-40"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />

                        {/* Navigation Overlay */}
                        <div className="absolute bottom-6 left-6 right-6 p-6 bg-zinc-950/90 backdrop-blur-xl border border-zinc-800 rounded-xl">
                            {selectedJob ? (
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h2 className="text-2xl text-white font-bold mb-1">{selectedJob.location}</h2>
                                        <div className="flex items-center gap-4 text-zinc-400">
                                            <span className="flex items-center gap-1"><Truck className="w-4 h-4" /> Unit 4 Enroute</span>
                                            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> ETA: 8 mins</span>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        {selectedJob.status !== 'RESOLVED' && (
                                            <button
                                                onClick={() => handleStatusUpdate(selectedJob.id, 'RESOLVED')}
                                                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg shadow-lg shadow-emerald-900/20 transition-all flex items-center gap-2"
                                            >
                                                <CheckCircle className="w-5 h-5" />
                                                Mark Resolved
                                            </button>
                                        )}
                                        <button className="p-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg border border-zinc-700 transition-colors">
                                            <Phone className="w-5 h-5" />
                                        </button>
                                        <button className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg shadow-lg shadow-blue-900/20 transition-colors">
                                            <Navigation className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center text-zinc-500 py-4">Select a job to view dispatch details</div>
                            )}
                        </div>

                        {/* Top Left Status Indicator */}
                        {selectedJob && (
                            <div className="absolute top-6 left-6 flex gap-2">
                                <div className="bg-black/80 backdrop-blur text-white px-4 py-2 rounded-lg border border-zinc-800 font-mono text-sm flex items-center gap-2">
                                    <AlertTriangle className={`w-4 h-4 ${selectedJob.priority === 'HIGH' ? 'text-red-500' : 'text-orange-500'}`} />
                                    {selectedJob.type}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
