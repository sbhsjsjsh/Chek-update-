'use client';

import { useState } from 'react';
import { MapPin, Bed, Bath, Square, ArrowRight, CheckCircle2, Building, Shield, Zap, Mail } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';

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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 pt-6 px-6 pointer-events-none">
        <div className={`max-w-5xl mx-auto bg-slate-900/50 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)] rounded-full h-16 flex items-center justify-between px-6 transition-all duration-300 pointer-events-auto relative z-50 ${isMobileMenuOpen ? 'bg-slate-900/80 border-white/20' : ''}`}>
          <div className="flex items-center gap-3 group cursor-pointer relative z-50">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_0_15px_rgba(168,85,247,0.5)] group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_0_25px_rgba(168,85,247,0.8)] group-hover:scale-105 transition-all duration-300">
              <span className="text-white font-bold text-lg drop-shadow-md">L</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-white drop-shadow-sm">Lumina</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
            <a href="#properties" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Properties</a>
            <a href="#services" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Services</a>
            <a href="#contact" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Contact</a>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="/login" className="hidden sm:block text-sm font-semibold text-slate-300 hover:text-white transition-colors">
              Log in
            </a>
            <a href="/dashboard" className="hidden sm:flex relative group overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/30 text-white px-6 py-2 rounded-full text-sm font-bold transition-all shadow-[0_4px_15px_rgba(0,0,0,0.2)]">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 flex items-center gap-2">
                Dashboard <ArrowRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </span>
            </a>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="sm:hidden relative z-50 w-10 h-10 flex items-center justify-center text-white focus:outline-none ml-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="sr-only">Toggle menu</span>
              <div className="w-6 h-5 flex flex-col justify-between items-end overflow-hidden">
                 <span className={`block h-[2px] bg-white rounded-full transition-all duration-300 ease-out origin-right ${isMobileMenuOpen ? 'w-6 -translate-x-[2px] -translate-y-[1px] -rotate-45' : 'w-6'}`} />
                 <span className={`block h-[2px] bg-white rounded-full transition-all duration-300 ease-out ${isMobileMenuOpen ? 'opacity-0 translate-x-4' : 'w-5 opacity-100'}`} />
                 <span className={`block h-[2px] bg-white rounded-full transition-all duration-300 ease-out origin-right ${isMobileMenuOpen ? 'w-6 -translate-x-[2px] translate-y-[1px] rotate-45' : 'w-4'}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-0 left-0 w-full h-[100dvh] bg-slate-950/95 backdrop-blur-3xl pointer-events-auto flex flex-col pt-32 px-6 pb-8 z-40 overflow-hidden"
            >
              <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-bl from-indigo-500 via-purple-500 to-pink-500 blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tr from-cyan-500 via-blue-500 to-indigo-500 blur-[120px]" />
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="flex flex-col gap-8 relative z-10 text-center items-center mt-10"
              >
                <a href="#properties" onClick={() => setIsMobileMenuOpen(false)} className="text-4xl font-bold text-white hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-cyan-300 hover:to-indigo-400 transition-all">Properties</a>
                <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-4xl font-bold text-white hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-400 hover:to-purple-400 transition-all">Services</a>
                <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-4xl font-bold text-white hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 transition-all">Contact</a>
                
                <div className="w-16 h-px bg-white/10 my-4" />
                
                <a href="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-semibold text-slate-300 hover:text-white transition-colors">
                  Log in
                </a>
                <a href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="mt-4 relative group overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/30 text-white px-10 py-4 rounded-full text-lg font-bold transition-all shadow-[0_4px_15px_rgba(0,0,0,0.2)]">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Open Dashboard <ArrowRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </span>
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-40 blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tl from-cyan-400 via-blue-500 to-indigo-600 opacity-40 blur-[140px] mix-blend-screen" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-tight drop-shadow-2xl">
            The modern operating system for <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300 drop-shadow-[0_0_15px_rgba(167,139,250,0.4)]">real estate.</span>
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Manage listings, close deals, and grow your agency with an ultra-fast, perfectly designed platform built for the modern realtor.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-gradient-to-b from-indigo-500 to-indigo-700 hover:from-indigo-400 hover:to-indigo-600 text-white rounded-full font-semibold transition-all shadow-[0_10px_40px_rgba(99,102,241,0.6),inset_0_1px_0_rgba(255,255,255,0.4)] flex items-center justify-center gap-2">
              Start Free Trial <ArrowRight className="w-4 h-4 text-indigo-100" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 text-white rounded-full font-semibold transition-all shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section id="properties" className="py-24 bg-slate-900 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">Featured Properties</h2>
              <p className="mt-2 text-slate-400">Discover hand-picked premium real estate</p>
            </div>
            <a href="#" className="mt-4 md:mt-0 text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
              View all listings <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROPERTIES.map((property) => (
              <div key={property.id} className="group relative bg-white/5 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_40px_rgba(99,102,241,0.2)] transition-all duration-500 border border-white/10 hover:border-white/20">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/10 group-hover:to-purple-500/10 transition-all duration-500" />
                <div className="relative h-64 overflow-hidden p-2">
                  <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                    <Image
                      src={property.image}
                      alt={property.title}
                      fill
                      referrerPolicy="no-referrer"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={property.id === 1}
                    />
                  </div>
                  <div className="absolute top-5 right-5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-[0_4px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] border border-white/10">
                    {property.price}
                  </div>
                </div>
                <div className="p-6 relative z-10">
                  <h3 className="text-xl font-bold text-white mb-2 drop-shadow-sm">{property.title}</h3>
                  <div className="flex items-center text-slate-300 text-sm mb-6">
                    <MapPin className="w-4 h-4 mr-1.5 text-indigo-400" />
                    {property.location}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-center gap-4 text-sm text-slate-300 font-medium">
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
      <section id="services" className="py-24 bg-slate-950 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl font-bold tracking-tight text-white drop-shadow-lg">Everything you need to succeed</h2>
            <p className="mt-4 text-slate-400 drop-shadow-sm">Our platform provides end-to-end tools to manage your properties, clients, and team.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {SERVICES.map((service, index) => (
              <div key={index} className="flex flex-col items-center bg-white/5 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition-transform duration-500 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-indigo-300 rounded-[2rem] shadow-[inset_0_2px_15px_rgba(99,102,241,0.3),0_0_20px_rgba(99,102,241,0.2)] flex items-center justify-center mb-8 relative z-10">
                  <service.icon className="w-10 h-10 drop-shadow-[0_0_10px_rgba(165,180,252,0.6)]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 relative z-10">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed max-w-sm relative z-10">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-600/30 via-slate-900 to-slate-900" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] mix-blend-screen" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 drop-shadow-2xl">Ready to transform your real estate business?</h2>
          <p className="text-slate-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto drop-shadow-md">Get in touch with our team to schedule a custom demo and see how Lumina can accelerate your growth.</p>
          <form className="bg-white/10 border border-white/20 p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] max-w-md mx-auto backdrop-blur-2xl">
            <div className="space-y-5 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">Full Name</label>
                <input type="text" className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-black/30 transition-all shadow-inner" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">Email Address</label>
                <input type="email" className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-black/30 transition-all shadow-inner" placeholder="john@example.com" />
              </div>
              <button type="button" className="w-full bg-gradient-to-b from-indigo-500 to-indigo-700 hover:from-indigo-400 hover:to-indigo-600 text-white font-bold py-4 rounded-2xl transition-all shadow-[0_8px_20px_rgba(99,102,241,0.4),inset_0_1px_0_rgba(255,255,255,0.3)] flex items-center justify-center gap-2 mt-8">
                <Mail className="w-5 h-5 drop-shadow-sm" /> Send Message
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
