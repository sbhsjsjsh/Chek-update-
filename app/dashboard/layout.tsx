import { ReactNode } from 'react';
import { Home, Building, Users, Settings, LogOut, Bell, Search } from 'lucide-react';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white flex overflow-hidden text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-100 bg-slate-50 flex-col p-6 hidden md:flex">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">L</div>
          <span className="text-xl font-bold tracking-tight text-slate-800">Lumina</span>
        </div>
        
        <nav className="flex-1 space-y-1">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 rounded-xl text-indigo-600 font-medium transition-shadow shadow-sm">
            <Home className="w-5 h-5 flex-shrink-0" />
            Dashboard
          </Link>
          <Link href="/dashboard/properties" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-700 transition-colors cursor-pointer">
            <Building className="w-5 h-5 flex-shrink-0" />
            Properties
          </Link>
          <Link href="/dashboard/clients" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-700 transition-colors cursor-pointer">
            <Users className="w-5 h-5 flex-shrink-0" />
            Clients
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-700 transition-colors cursor-pointer">
            <Settings className="w-5 h-5 flex-shrink-0" />
            Settings
          </Link>
        </nav>
        
        <div className="mt-auto p-4 bg-indigo-50 rounded-2xl">
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">Pro Account</p>
          <p className="text-sm text-indigo-900 leading-snug mb-4">You have 12 active listings this month.</p>
          <button className="w-full py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors">Upgrade</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Top Header */}
        <header className="h-20 border-b border-slate-100 flex items-center justify-between px-6 md:px-10 sticky top-0 z-10 bg-white/80 backdrop-blur-md">
          <h1 className="text-2xl font-bold text-slate-800 hidden md:block">Dashboard Overview</h1>
          <div className="flex items-center gap-6 ml-auto">
            <div className="relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search properties..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="relative text-slate-400 hover:text-slate-600 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-white"></span>
              </button>
              <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden flex items-center justify-center font-bold text-slate-600">
                JD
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
