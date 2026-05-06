import { Plus } from 'lucide-react';
import Image from 'next/image';

const PROPERTIES = [
  {
    id: 1,
    title: 'Modern Minimalist Villa',
    price: '$1,250,000',
    location: 'Beverly Hills, CA',
    status: 'Active',
    views: '1,240',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
    type: 'Villa',
  },
  {
    id: 2,
    title: 'Skyline Penthouse Suite',
    price: '$890,000',
    location: 'Downtown Manhattan, NY',
    status: 'Pending',
    views: '890',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80',
    type: 'Apartment',
  },
  {
    id: 3,
    title: 'Lakeside Retreat Home',
    price: '$640,000',
    location: 'Lake Tahoe, NV',
    status: 'Sold',
    views: '2,100',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
    type: 'House',
  },
  {
    id: 4,
    title: 'Suburban Family Home',
    price: '$520,000',
    location: 'Austin, TX',
    status: 'Active',
    views: '430',
    image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=400&q=80',
    type: 'House',
  },
  {
    id: 5,
    title: 'Downtown Loft',
    price: '$450,000',
    location: 'Chicago, IL',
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
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 ml-auto">
          <Plus className="w-4 h-4" /> Add Property
        </button>
      </div>

      {/* Filters (Simplified) */}
      <div className="flex gap-6 border-b border-slate-100">
        <button className="text-sm font-bold text-indigo-600 border-b-2 border-indigo-600 pb-4 mb-[-2px]">All Listings</button>
        <button className="text-sm font-semibold text-slate-500 hover:text-slate-800 pb-4 mb-[-2px] transition-colors">Active</button>
        <button className="text-sm font-semibold text-slate-500 hover:text-slate-800 pb-4 mb-[-2px] transition-colors">Pending</button>
        <button className="text-sm font-semibold text-slate-500 hover:text-slate-800 pb-4 mb-[-2px] transition-colors">Sold</button>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROPERTIES.map((property) => (
          <div key={property.id} className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 flex flex-col">
            <div className="relative h-48 w-full group">
              <Image
                src={property.image}
                alt={property.title}
                fill
                referrerPolicy="no-referrer"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase backdrop-blur-md shadow-sm
                  ${property.status === 'Active' ? 'bg-emerald-500/90 text-white' : 
                    property.status === 'Pending' ? 'bg-amber-500/90 text-white' : 
                      'bg-slate-800/90 text-white'}`}>
                  {property.status}
                </span>
              </div>
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-slate-900 shadow-sm">
                {property.price}
              </div>
            </div>
            <div className="p-6">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{property.type}</div>
              <h3 className="font-bold text-slate-800 text-lg mb-1 leading-tight">{property.title}</h3>
              <p className="text-sm text-slate-500 mb-6">{property.location}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-200/60">
                <div className="text-xs font-semibold text-slate-500">
                  <span className="text-slate-900">{property.views}</span> Views
                </div>
                <button className="text-indigo-600 text-sm font-semibold hover:underline">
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
