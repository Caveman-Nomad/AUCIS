"use client";
import { AlertCircle, Camera, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Incident {
    id: string;
    type: string;
    location: string;
    confidence: number;
    reasoning: string;
}

export function IncidentFeed({ incidents }: { incidents: Incident[] }) {
    return (
        <div className="glass-panel p-6 rounded-xl h-full flex flex-col">
            <h3 className="text-sm font-medium text-zinc-400 mb-4 flex items-center gap-2">
                <Camera className="w-4 h-4 text-red-500" />
                LIVE INTELLIGENCE FEED
            </h3>

            <div className="space-y-3 overflow-y-auto custom-scrollbar">
                <AnimatePresence>
                    {incidents.length === 0 && (
                        <div className="text-zinc-600 text-sm italic">Scanning city feeds...</div>
                    )}
                    {incidents.map((incident) => (
                        <motion.div
                            key={incident.id}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-black/40 border border-zinc-800 p-3 rounded-lg flex items-start gap-3"
                        >
                            <div className="p-2 bg-red-500/10 rounded-md">
                                <AlertCircle className="w-4 h-4 text-red-500" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-sm font-bold text-white">{incident.type}</span>
                                    <span className="text-xs font-mono bg-red-500/20 text-red-400 px-1 rounded">
                                        {(incident.confidence * 100).toFixed(0)}% PROB
                                    </span>
                                </div>
                                <div className="text-xs text-zinc-400 flex items-center gap-1 mb-1">
                                    <MapPin className="w-3 h-3" /> {incident.location}
                                </div>
                                <p className="text-xs text-zinc-500 italic">"{incident.reasoning}"</p>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
