import { Building, TrendingUp, Users, DollarSign, Plus } from 'lucide-react';
import Image from 'next/image';

const STATS = [
  { label: 'Total Properties', value: '45', icon: Building, trend: '+12%', trendUp: true },
  { label: 'Active Listings', value: '18', icon: TrendingUp, trend: '+4%', trendUp: true },
  { label: 'Total Clients', value: '124', icon: Users, trend: '+18%', trendUp: true },
  { label: 'Total Revenue', value: '$84.5M', icon: DollarSign, trend: '+24%', trendUp: true },
];

const RECENT_PROPERTIES = [
  {
    id: 1,
    title: 'Modern Minimalist Villa',
    price: '$1,250,000',
    location: 'Beverly Hills, CA',
    status: 'Active',
    views: '1,240',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    title: 'Skyline Penthouse Suite',
    price: '$890,000',
    location: 'Downtown Manhattan, NY',
    status: 'Pending',
    views: '890',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    title: 'Lakeside Retreat Home',
    price: '$640,000',
    location: 'Lake Tahoe, NV',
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
          <p className="text-sm text-slate-500 mt-1">Welcome back, John. Here's what's happening today.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 ml-auto">
          <Plus className="w-4 h-4" /> Add Property
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, i) => (
          <div key={i} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col">
            <div className="flex items-center gap-3 mb-2">
              <stat.icon className="w-4 h-4 text-slate-400" />
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            </div>
            <p className="text-2xl font-bold mt-1 text-slate-900">{stat.value}</p>
            <span className={`text-xs font-bold uppercase mt-2 block ${stat.trendUp ? 'text-emerald-500' : 'text-slate-400'}`}>
              {stat.trend} {stat.trendUp ? '↑' : ''}
            </span>
          </div>
        ))}
      </div>

      {/* Recent Properties Table */}
      <div className="bg-white rounded-3xl border border-slate-100 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <h2 className="font-bold text-slate-800">Recent Properties</h2>
          <button className="text-indigo-600 text-sm font-semibold">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-[10px] uppercase tracking-widest text-slate-400 font-bold">
              <tr>
                <th className="px-6 py-4">Property</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Views</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-50">
              {RECENT_PROPERTIES.map((property) => (
                <tr key={property.id}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={property.image}
                          alt={property.title}
                          fill
                          referrerPolicy="no-referrer"
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 mb-0.5">{property.title}</p>
                        <p className="text-xs text-slate-400">{property.location}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase
                      ${property.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                        property.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 
                          'bg-slate-100 text-slate-600'}`}>
                      {property.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900">
                    {property.price}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {property.views}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-indigo-600 font-semibold text-sm hover:underline">Edit</button>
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
