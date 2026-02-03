import Link from "next/link";
import { ShieldCheck, Radio, LayoutDashboard } from "lucide-react";

export default function GatewayPage() {
    return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-zinc-950 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2070')] bg-cover bg-center opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/50" />

            <div className="relative z-10 text-center space-y-8 max-w-2xl px-6">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-4">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        SYSTEM ONLINE • AUTONOMOUSHACKS '26
                    </div>
                    <h1 className="text-5xl font-bold tracking-tighter text-white">AUCIS <span className="text-emerald-500">GUJARAT</span></h1>
                    <p className="text-zinc-400 text-lg">Autonomous Urban Cleanliness Intelligence System</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    {/* Admin Node */}
                    <Link href="/dashboard" className="group relative p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-900/80 transition-all text-left">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <LayoutDashboard className="w-10 h-10 text-emerald-500 mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">Command Center</h3>
                        <p className="text-sm text-zinc-400">Administration, Surveillance & Analytics Dashboard.</p>
                    </Link>

                    {/* Field Node */}
                    <Link href="/dispatch" className="group relative p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-orange-500/50 hover:bg-zinc-900/80 transition-all text-left">
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <Radio className="w-10 h-10 text-orange-500 mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">Field Unit</h3>
                        <p className="text-sm text-zinc-400">Mobile Interface for Dispatch & Job Resolution.</p>
                    </Link>
                </div>

                <p className="text-xs text-zinc-600 font-mono pt-8">
                    SECURE GATEWAY • AUTHORIZED PERSONNEL ONLY
                </p>
            </div>
        </div>
    );
}
