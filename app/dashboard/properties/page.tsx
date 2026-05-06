import { Plus } from 'lucide-react';
import Image from 'next/image';

const PROPERTIES = [
  {
    id: 1,
    title: 'Modern Minimalist Villa',
    price: '₹12.5 Cr',
    location: 'Bandra West, Mumbai',
    status: 'Active',
    views: '1,240',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
    type: 'Villa',
  },
  {
    id: 2,
    title: 'Skyline Penthouse Suite',
    price: '₹8.9 Cr',
    location: 'UB City, Bengaluru',
    status: 'Pending',
    views: '890',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80',
    type: 'Apartment',
  },
  {
    id: 3,
    title: 'Lakeside Retreat Home',
    price: '₹6.4 Cr',
    location: 'Lonavala, Maharashtra',
    status: 'Sold',
    views: '2,100',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
    type: 'House',
  },
  {
    id: 4,
    title: 'Suburban Family Home',
    price: '₹5.2 Cr',
    location: 'Whitefield, Bengaluru',
    status: 'Active',
    views: '430',
    image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=400&q=80',
    type: 'House',
  },
  {
    id: 5,
    title: 'Downtown Loft',
    price: '₹4.5 Cr',
    location: 'Cyber City, Gurugram',
    status: 'Active',
    views: '850',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=80',
    type: 'Loft',
  }
];

export default function PropertiesPage() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="hidden">
          <h1 className="text-2xl font-bold text-slate-800">Properties</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your real estate listings and portfolio.</p>
        </div>
        <button className="bg-gradient-to-b from-indigo-500 to-indigo-700 hover:from-indigo-400 hover:to-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-[0_4px_15px_rgba(99,102,241,0.4),inset_0_1px_0_rgba(255,255,255,0.3)] flex items-center gap-2 ml-auto">
          <Plus className="w-4 h-4 drop-shadow-sm" /> Add Property
        </button>
      </div>

      {/* Filters (Simplified) */}
      <div className="flex gap-6 border-b border-white/10">
        <button className="text-sm font-bold text-indigo-400 border-b-2 border-indigo-400 pb-4 mb-[-2px] drop-shadow-sm">All Listings</button>
        <button className="text-sm font-semibold text-slate-400 hover:text-white pb-4 mb-[-2px] transition-colors">Active</button>
        <button className="text-sm font-semibold text-slate-400 hover:text-white pb-4 mb-[-2px] transition-colors">Pending</button>
        <button className="text-sm font-semibold text-slate-400 hover:text-white pb-4 mb-[-2px] transition-colors">Sold</button>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROPERTIES.map((property) => (
          <div key={property.id} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden flex flex-col shadow-[0_8px_30px_rgba(0,0,0,0.2)] group relative hover:border-white/20 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/10 group-hover:to-purple-500/10 transition-all duration-500" />
            <div className="relative h-48 w-full overflow-hidden p-2">
              <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.3)]">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="absolute top-5 left-5">
                <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase shadow-md border
                  ${property.status === 'Active' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30 backdrop-blur-md' : 
                    property.status === 'Pending' ? 'bg-amber-500/20 text-amber-300 border-amber-500/30 backdrop-blur-md' : 
                      'bg-slate-800/80 text-white border-white/10 backdrop-blur-md'}`}>
                  {property.status}
                </span>
              </div>
              <div className="absolute top-5 right-5 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-[0_4px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] border border-white/10">
                {property.price}
              </div>
            </div>
            <div className="p-6 relative z-10">
              <div className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest mb-2">{property.type}</div>
              <h3 className="font-bold text-white text-lg mb-1 leading-tight drop-shadow-sm">{property.title}</h3>
              <p className="text-sm text-slate-400 mb-6">{property.location}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="text-xs font-semibold text-slate-400">
                  <span className="text-white drop-shadow-sm">{property.views}</span> Views
                </div>
                <button className="text-indigo-400 text-sm font-semibold hover:text-indigo-300 hover:underline transition-colors">
                  Edit Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
