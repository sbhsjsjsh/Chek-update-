import { ReactNode } from 'react';
import { Home, LayoutDashboard, Building, Users, Settings, Bell, Search } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 flex overflow-hidden text-slate-200 font-sans relative">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/30 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tl from-cyan-500/20 to-blue-500/30 blur-[130px] mix-blend-screen" />
      </div>

      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-white/5 backdrop-blur-md flex-col p-6 hidden md:flex relative z-10">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold text-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_0_15px_rgba(168,85,247,0.5)] overflow-hidden relative">
            <Image src="https://i.ibb.co/pBGTqHnc/file-00000000429871fa92436cd7eab38f9c.png" alt="Logo" fill className="object-cover" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white drop-shadow-sm">Lumina Estate</span>
        </div>
        
        <nav className="flex-1 space-y-1">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all cursor-pointer">
            <Home className="w-5 h-5 flex-shrink-0" />
            Home
          </Link>
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white font-semibold transition-all shadow-[0_4px_15px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.1)]">
            <LayoutDashboard className="w-5 h-5 flex-shrink-0 drop-shadow-sm" />
            Dashboard
          </Link>
          <Link href="/dashboard/properties" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all cursor-pointer">
            <Building className="w-5 h-5 flex-shrink-0" />
            Properties
          </Link>
          <Link href="/dashboard/clients" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all cursor-pointer">
            <Users className="w-5 h-5 flex-shrink-0" />
            Clients
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all cursor-pointer">
            <Settings className="w-5 h-5 flex-shrink-0" />
            Settings
          </Link>
        </nav>
        
        <div className="mt-auto p-4 bg-gradient-to-b from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
          <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2">Pro Account</p>
          <p className="text-sm text-indigo-100 leading-snug mb-4">You have 12 active listings this month.</p>
          <button className="w-full py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-bold rounded-xl shadow-[0_4px_15px_rgba(99,102,241,0.4),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:scale-[1.02]">Upgrade</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-transparent relative z-10">
        {/* Top Header */}
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 md:px-10 sticky top-0 z-20 bg-slate-950/40 backdrop-blur-xl">
          <h1 className="text-2xl font-bold text-white hidden md:block drop-shadow-md">Dashboard Overview</h1>
          <div className="flex items-center gap-6 ml-auto">
            <div className="relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search properties..." 
                className="pl-10 pr-4 py-2 bg-black/20 border border-white/10 rounded-full text-sm w-64 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-all shadow-inner"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="relative text-slate-400 hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-slate-950 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full border border-white/20 shadow-[0_4px_10px_rgba(99,102,241,0.4)] flex items-center justify-center font-bold text-white">
                RS
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}
