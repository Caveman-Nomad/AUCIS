"use client";
import { Sidebar } from "@/components/Sidebar";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen overflow-hidden bg-black text-white">
            <Sidebar />
            <main className="flex-1 overflow-y-auto relative">
                {/* Background Grid Effect */}
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                    style={{
                        backgroundImage: "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)",
                        backgroundSize: "40px 40px"
                    }}>
                </div>
                <div className="relative z-10 p-6">
                    {children}
                </div>
            </main>
        </div>
    );
}
