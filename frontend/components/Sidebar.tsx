import Link from "next/link";
import { LayoutDashboard, AlertTriangle, Activity, Settings, ShieldCheck, Camera, Radio } from "lucide-react";

export function Sidebar() {
    return (
        <aside className="w-64 border-r border-zinc-800 bg-black/50 backdrop-blur-md flex flex-col">
            <div className="p-6 border-b border-zinc-800">
                <h1 className="text-xl font-bold tracking-tighter text-white flex items-center gap-2">
                    <ShieldCheck className="w-6 h-6 text-emerald-500" />
                    AUCIS Gujarat
                </h1>
                <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest">Ahmedabad Urban Unit</p>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                <NavItem href="/dashboard" icon={<LayoutDashboard />} label="Mission Control" />
                {/* Dispatch Ops moves to Field Unit */}
                <NavItem href="/cctv-surveillance" icon={<Camera />} label="CCTV Surveillance" />
                <NavItem href="/incident-intel" icon={<AlertTriangle />} label="Incident Intel" />
                <NavItem href="/system-health" icon={<Activity />} label="System Health" />
                <NavItem href="/configuration" icon={<Settings />} label="Configuration" />
            </nav>

            <div className="p-4 border-t border-zinc-800">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-mono text-emerald-500">SYSTEM ORIGINAL • ONLINE</span>
                </div>
            </div>
        </aside>
    );
}

function NavItem({ href, icon, label, active = false }: { href: string; icon: any; label: string; active?: boolean }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${active
                ? "bg-zinc-800 text-white"
                : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
                }`}
        >
            {icon}
            {label}
        </Link>
    );
}
