import { MapPin, Bed, Bath, Square, ArrowRight, CheckCircle2, Building, Shield, Zap, Mail } from 'lucide-react';
import Image from 'next/image';

const PROPERTIES = [
  {
    id: 1,
    title: 'Modern Minimalist Villa',
    price: '$1,250,000',
    location: 'Beverly Hills, CA',
    beds: 4,
    baths: 3,
    sqft: '3,200',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Skyline Penthouse Suite',
    price: '$890,000',
    location: 'Downtown Manhattan, NY',
    beds: 2,
    baths: 2,
    sqft: '1,800',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Lakeside Retreat Home',
    price: '$640,000',
    location: 'Lake Tahoe, NV',
    beds: 3,
    baths: 2.5,
    sqft: '2,400',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  },
];

const SERVICES = [
  {
    title: 'Property Listing Management',
    description: 'Easily add, edit, and organize your real estate portfolio with our streamlined dashboard.',
    icon: Building,
  },
  {
    title: 'Secure Transactions',
    description: 'Bank-grade security ensures all your deals and client data are kept safe and confidential.',
    icon: Shield,
  },
  {
    title: 'Lightning Fast Analytics',
    description: 'Get real-time insights into property views, market trends, and lead generation.',
    icon: Zap,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Lumina</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
            <a href="#properties" className="hover:text-slate-800 transition-colors">Properties</a>
            <a href="#services" className="hover:text-slate-800 transition-colors">Services</a>
            <a href="#contact" className="hover:text-slate-800 transition-colors">Contact</a>
          </div>
          <a href="/dashboard" className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors">
            Sign In
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-30 bg-gradient-to-r from-blue-100 to-indigo-100 blur-3xl rounded-full mix-blend-multiply" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 max-w-4xl mx-auto leading-tight">
            The modern operating system for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400">real estate.</span>
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Manage listings, close deals, and grow your agency with an ultra-fast, perfectly designed platform built for the modern realtor.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-semibold transition-all flex items-center justify-center gap-2">
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 hover:border-slate-300 text-slate-900 rounded-full font-semibold transition-all shadow-sm shadow-slate-100/50">
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section id="properties" className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">Featured Properties</h2>
              <p className="mt-2 text-slate-500">Discover hand-picked premium real estate</p>
            </div>
            <a href="#" className="mt-4 md:mt-0 text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-1">
              View all listings <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROPERTIES.map((property) => (
              <div key={property.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm shadow-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 border border-slate-100">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    referrerPolicy="no-referrer"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={property.id === 1}
                  />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-slate-900 shadow-sm">
                    {property.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{property.title}</h3>
                  <div className="flex items-center text-slate-500 text-sm mb-6">
                    <MapPin className="w-4 h-4 mr-1.5" />
                    {property.location}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-4 text-sm text-slate-600 font-medium">
                      <div className="flex items-center gap-1.5"><Bed className="w-4 h-4 text-slate-400" /> {property.beds}</div>
                      <div className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-slate-400" /> {property.baths}</div>
                      <div className="flex items-center gap-1.5"><Square className="w-4 h-4 text-slate-400" /> {property.sqft}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Everything you need to succeed</h2>
            <p className="mt-4 text-slate-500">Our platform provides end-to-end tools to manage your properties, clients, and team.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {SERVICES.map((service, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed max-w-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-400 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Ready to transform your real estate business?</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">Get in touch with our team to schedule a custom demo and see how Lumina can accelerate your growth.</p>
          <form className="bg-white/5 border border-white/10 p-8 rounded-3xl max-w-md mx-auto backdrop-blur-md">
            <div className="space-y-4 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1.5">Full Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1.5">Email Address</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" placeholder="john@example.com" />
              </div>
              <button type="button" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 mt-6">
                <Mail className="w-4 h-4" /> Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 text-slate-500 border-t border-white/10 text-sm text-center">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="font-bold text-lg">Lumina</span>
          </div>
          <p>© {new Date().getFullYear()} Lumina Estate. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
