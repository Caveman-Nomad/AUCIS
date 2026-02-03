"use client";
import { Maximize2, Mic, MoreVertical, Wifi, Upload, Image as ImageIcon, X, Scan, Loader2, BrainCircuit, CheckCircle, AlertTriangle } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function CCTVPage() {
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [analysis, setAnalysis] = useState<any | null>(null);

    const feeds = [
        { id: "CAM-04", location: "Manek Chowk, Ahmedabad", status: "LIVE", type: "Market Zone", src: "/cctv3.png" },
        { id: "CAM-12", location: "SG Highway, Gandhinagar", status: "LIVE", type: "Main Road", src: "/cctv2.png" },
        { id: "CAM-01", location: "Kalupur Pol, Walled City", status: "ALERT", type: "Residential", src: "/cctv1.png" },
        { id: "CAM-07", location: "Law Garden Area", status: "LIVE", type: "Public Park", src: "/cctv4.png" },
    ];

    const handleFileSelect = (file: File) => {
        if (!file.type.startsWith('image/')) return;
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        setAnalysis(null);
    };

    const analyzeImage = async () => {
        if (!selectedFile) return;
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('file', selectedFile);

            const res = await fetch('http://localhost:8000/analyze-image', {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) {
                const errText = await res.text();
                throw new Error(`Server Error (${res.status}): ${errText}`);
            }

            const data = await res.json();
            setAnalysis(data);
        } catch (error: any) {
            console.error(error);
            alert(`Analysis Failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-full flex flex-col gap-6">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-light text-white">CCTV Surveillance</h2>
                    <p className="text-zinc-500">Live Feeds • Ahmedabad Municipal Corporation Net</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        <span className="text-xs font-bold text-zinc-300">REC</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-2 gap-6 flex-1 overflow-y-auto pb-6">
                {feeds.map((feed) => (
                    <div key={feed.id} className="glass-panel p-1 rounded-xl relative group overflow-hidden">
                        {/* Camera Overlay UI */}
                        <div className="absolute top-4 left-4 z-10 flex gap-2">
                            <span className="bg-black/60 text-white text-xs px-2 py-1 font-mono rounded backdrop-blur-sm">{feed.id}</span>
                            <span className="bg-black/60 text-white text-xs px-2 py-1 font-mono rounded backdrop-blur-sm">{feed.status}</span>
                        </div>

                        <div className="absolute top-4 right-4 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-1.5 bg-black/60 text-white rounded hover:bg-black"><Maximize2 className="w-4 h-4" /></button>
                            <button className="p-1.5 bg-black/60 text-white rounded hover:bg-black"><MoreVertical className="w-4 h-4" /></button>
                        </div>

                        <div className="absolute bottom-4 left-4 z-10">
                            <p className="text-white font-medium drop-shadow-md">{feed.location}</p>
                            <p className="text-zinc-300 text-xs drop-shadow-md flex items-center gap-2">
                                <Wifi className="w-3 h-3" /> Signal Strong • {feed.type}
                            </p>
                        </div>

                        {/* Image Feed */}
                        <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
                            <Image
                                src={feed.src}
                                alt={feed.location}
                                fill
                                className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                            {/* Scanlines Effect */}
                            <div className="absolute inset-0 pointer-events-none opacity-20"
                                style={{
                                    background: "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))",
                                    backgroundSize: "100% 2px, 3px 100%"
                                }}
                            />
                        </div>

                        {feed.status === "ALERT" && (
                            <div className="absolute inset-0 border-4 border-red-500/50 rounded-xl pointer-events-none animate-pulse" />
                        )}
                    </div>
                ))}
            </div>
            {/* Manual Upload Section */}
            <div className="bg-white dark:bg-black/50 backdrop-blur-md rounded-xl border border-zinc-200 dark:border-zinc-800/50 p-6 mt-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-purple-500/10 rounded-lg">
                        <Upload className="w-5 h-5 text-purple-500" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Manual Intelligence Overlay</h3>
                        <p className="text-zinc-500 text-sm">Upload static imagery for Gemini Vision analysis.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Upload Area */}
                    <div className="space-y-4">
                        <div
                            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${previewUrl ? 'border-purple-500/50 bg-purple-500/5' : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700'}`}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                                e.preventDefault();
                                const file = e.dataTransfer.files[0];
                                if (file) handleFileSelect(file);
                            }}
                        >
                            <input
                                type="file"
                                id="manual-upload"
                                className="hidden"
                                accept="image/*"
                                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                            />

                            {previewUrl ? (
                                <div className="relative group">
                                    <img src={previewUrl} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-lg" />
                                    <button
                                        onClick={() => {
                                            setPreviewUrl(null);
                                            setAnalysis(null);
                                        }}
                                        className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full hover:bg-red-500 transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ) : (
                                <label htmlFor="manual-upload" className="cursor-pointer flex flex-col items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                                        <ImageIcon className="w-6 h-6 text-zinc-400" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-zinc-700 dark:text-zinc-200">Click to upload or drag & drop</p>
                                        <p className="text-xs text-zinc-500 mt-1">Supports JPG, PNG (Max 5MB)</p>
                                    </div>
                                </label>
                            )}
                        </div>

                        {previewUrl && !analysis && (
                            <button
                                onClick={analyzeImage}
                                disabled={loading}
                                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Analyzing with Gemini Vision...
                                    </>
                                ) : (
                                    <>
                                        <Scan className="w-4 h-4" />
                                        Run Diagnostics
                                    </>
                                )}
                            </button>
                        )}
                    </div>

                    {/* Analysis Results */}
                    <div className="bg-zinc-50 dark:bg-zinc-900/50 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
                        {!analysis && !loading && (
                            <div className="h-full flex flex-col items-center justify-center text-zinc-400 text-center gap-2">
                                <BrainCircuit className="w-8 h-8 opacity-20" />
                                <p>AI Analysis results will appear here.</p>
                            </div>
                        )}

                        {loading && (
                            <div className="h-full flex flex-col items-center justify-center gap-4">
                                <div className="relative w-16 h-16">
                                    <div className="absolute inset-0 border-4 border-zinc-200 dark:border-zinc-800 rounded-full" />
                                    <div className="absolute inset-0 border-4 border-purple-500 rounded-full border-t-transparent animate-spin" />
                                </div>
                                <div className="text-center space-y-1">
                                    <p className="font-medium text-zinc-900 dark:text-white">Processing Image</p>
                                    <p className="text-xs text-zinc-500">Extracting features & identifying debris...</p>
                                </div>
                            </div>
                        )}

                        {analysis && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className={`p-1.5 rounded-lg ${analysis.detected ? 'bg-red-500/10' : 'bg-emerald-500/10'}`}>
                                            {analysis.detected ? <AlertTriangle className="w-5 h-5 text-red-500" /> : <CheckCircle className="w-5 h-5 text-emerald-500" />}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-zinc-900 dark:text-white">
                                                {analysis.detected ? "Issues Detected" : "Area Clear"}
                                            </h4>
                                            <p className="text-xs text-zinc-500">Confidence: {(analysis.items?.[0]?.confidence * 100 || 98).toFixed(1)}%</p>
                                        </div>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${analysis.severity === 'high' ? 'bg-red-500 text-white' :
                                        analysis.severity === 'medium' ? 'bg-orange-500 text-white' :
                                            'bg-emerald-500 text-white'
                                        }`}>
                                        {analysis.severity || 'LOW'} SEVERITY
                                    </span>
                                </div>

                                <div className="p-4 bg-white dark:bg-black/20 rounded-lg border border-zinc-200 dark:border-zinc-800">
                                    <p className="text-sm text-zinc-600 dark:text-zinc-300 italic">
                                        "{analysis.analysis || "No analysis description provided."}"
                                    </p>
                                </div>

                                {analysis.items?.length > 0 && (
                                    <div className="space-y-3">
                                        <h5 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Identified Objects</h5>
                                        {analysis.items.map((item: any, i: number) => (
                                            <div key={i} className="flex justify-between items-center p-3 bg-white dark:bg-zinc-800 rounded border border-zinc-100 dark:border-zinc-700">
                                                <div className="flex items-center gap-3">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                                    <span className="font-medium text-zinc-800 dark:text-zinc-200 capitalize">{item.type.replace('_', ' ')}</span>
                                                </div>
                                                <span className="text-xs text-zinc-500">{item.location}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
