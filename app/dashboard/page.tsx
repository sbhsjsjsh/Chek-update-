import { Building, TrendingUp, Users, IndianRupee, Plus } from 'lucide-react';
import Image from 'next/image';

const STATS = [
  { label: 'Total Properties', value: '45', icon: Building, trend: '+12%', trendUp: true },
  { label: 'Active Listings', value: '18', icon: TrendingUp, trend: '+4%', trendUp: true },
  { label: 'Total Clients', value: '124', icon: Users, trend: '+18%', trendUp: true },
  { label: 'Total Revenue', value: '₹84.5Cr', icon: IndianRupee, trend: '+24%', trendUp: true },
];

const RECENT_PROPERTIES = [
  {
    id: 1,
    title: 'Modern Minimalist Villa',
    price: '₹12.5 Cr',
    location: 'Bandra West, Mumbai',
    status: 'Active',
    views: '1,240',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    title: 'Skyline Penthouse Suite',
    price: '₹8.9 Cr',
    location: 'UB City, Bengaluru',
    status: 'Pending',
    views: '890',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    title: 'Lakeside Retreat Home',
    price: '₹6.4 Cr',
    location: 'Lonavala, Maharashtra',
    status: 'Sold',
    views: '2,100',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
  },
];

export default function DashboardOverview() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="hidden">
          {/* Hidden as layout header handles this in theme, but preserved for structural requirement */}
          <h1 className="text-2xl font-bold text-slate-800">Overview</h1>
          <p className="text-sm text-slate-500 mt-1">Welcome back, Rahul. Here's what's happening today.</p>
        </div>
        <button className="bg-gradient-to-b from-indigo-500 to-indigo-700 hover:from-indigo-400 hover:to-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-[0_4px_15px_rgba(99,102,241,0.4),inset_0_1px_0_rgba(255,255,255,0.3)] flex items-center gap-2 ml-auto">
          <Plus className="w-4 h-4 drop-shadow-sm" /> Add Property
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, i) => (
          <div key={i} className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 flex flex-col shadow-[0_8px_30px_rgba(0,0,0,0.2)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="flex items-center gap-3 mb-2 relative z-10">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/10 shadow-inner">
                <stat.icon className="w-4 h-4 text-indigo-300 drop-shadow-sm" />
              </div>
              <p className="text-sm text-slate-400 font-semibold">{stat.label}</p>
            </div>
            <p className="text-3xl font-bold mt-2 text-white drop-shadow-sm relative z-10">{stat.value}</p>
            <span className={`text-xs font-bold uppercase mt-3 block relative z-10 ${stat.trendUp ? 'text-emerald-400' : 'text-slate-500'}`}>
              {stat.trend} {stat.trendUp ? '↑' : ''}
            </span>
          </div>
        ))}
      </div>

      {/* Recent Properties Table */}
      <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 flex flex-col overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
          <h2 className="font-bold text-white drop-shadow-sm">Recent Properties</h2>
          <button className="text-indigo-400 text-sm font-semibold hover:text-indigo-300 transition-colors">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-slate-400 font-bold border-b border-white/10">
              <tr>
                <th className="px-6 py-4">Property</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Views</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-white/5">
              {RECENT_PROPERTIES.map((property) => (
                <tr key={property.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-white/10 shadow-sm">
                        <Image
                          src={property.image}
                          alt={property.title}
                          fill
                          referrerPolicy="no-referrer"
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-white mb-0.5">{property.title}</p>
                        <p className="text-xs text-slate-400">{property.location}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase shadow-sm border
                      ${property.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                        property.status === 'Pending' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                          'bg-white/5 text-slate-400 border-white/10'}`}>
                      {property.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-white">
                    {property.price}
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {property.views}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-indigo-400 font-semibold text-sm hover:text-indigo-300 transition-colors">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
