'use client'

import React, { useState, useEffect, useRef } from 'react';
import { Film, Music, Lightbulb, Calendar, Award, Instagram, Youtube, Globe, Play, Menu, X, ArrowRight, Users, Mail, MapPin, Send, Star, Camera, Package, Shield, Clock, CheckCircle, Phone, Zap, Eye, Heart } from 'lucide-react';

const GrandNationEvents = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    interface Particle {
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      opacity: number;
    }

    const particles: Particle[] = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.3 + 0.1
      });
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      requestAnimationFrame(animate);
    };

    animate();
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  const services = [
    { 
      icon: Music, 
      title: "Premium Sound", 
      desc: "Crystal-clear audio systems for events of any scale, from intimate gatherings to large productions.",
      details: ["Professional PA Systems", "Wireless Audio", "Live Mixing", "Backup Equipment"]
    },
    { 
      icon: Lightbulb, 
      title: "Dynamic Lighting", 
      desc: "Transform your venue with intelligent lighting design that sets the perfect atmosphere.",
      details: ["Intelligent Moving Lights", "LED Systems", "Architectural Lighting", "Custom Programming"]
    },
    { 
      icon: Film, 
      title: "Professional Film", 
      desc: "Capture every moment with cinematic videography and expert photography services.",
      details: ["4K Video Production", "Multi-Camera Coverage", "Professional Photography", "Live Streaming"]
    }
  ];

  const packages = [
    {
      name: "Bronze",
      price: "From KES 40,000",
      ideal: "Perfect for intimate gatherings and small events",
      features: [
        "Basic PA System (2-4 hours)",
        "Standard lighting setup",
        "1 wireless microphone",
        "On-site technical support",
        "Setup and breakdown included"
      ]
    },
    {
      name: "Silver",
      price: "From KES 80,000",
      ideal: "Ideal for weddings and corporate functions",
      features: [
        "Enhanced sound system",
        "Professional lighting design",
        "2 wireless microphones",
        "DJ/MC services available",
        "Photography coverage (4 hours)",
        "Technical director on-site",
        "Full equipment backup"
      ],
      popular: true
    },
    {
      name: "Gold",
      price: "From KES 150,000",
      ideal: "Premium solution for large-scale productions",
      features: [
        "Premium line array system",
        "Spectacular lighting production",
        "Complete DJ & MC package",
        "Full videography coverage",
        "Professional photography team",
        "Backup systems guaranteed",
        "Dedicated production manager",
        "Post-event media delivery"
      ]
    }
  ];

  const stats = [
    { value: "50+", label: "Events Delivered" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "5+", label: "Years Experience" },
    { value: "24/7", label: "Support Available" }
  ];

  const testimonials = [
    { 
      name: "Sarah Kamau", 
      role: "Wedding Planner, Elite Events Kenya",
      text: "Working with Grand Nation Events was seamless. Their integrated approach meant we had one reliable partner handling sound, lighting, and video. The result was spectacular!" 
    },
    { 
      name: "David Ochieng", 
      role: "Events Manager, Tech Solutions Ltd",
      text: "Professional team, premium equipment, and flawless execution. Our annual conference was a huge success thanks to Grand Nation's technical expertise." 
    },
    { 
      name: "Grace Mwangi", 
      role: "Director, Community Outreach Foundation",
      text: "They understood our needs and budget perfectly. The quality of service exceeded our expectations. Highly recommended for any serious event." 
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const HomePage = () => (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black z-10" />
        
        <div className="relative z-20 text-center px-6 max-w-7xl mx-auto py-32">
          <div className="inline-block mb-6 px-6 py-2 border border-yellow-600/40 rounded-full text-sm text-yellow-500 font-medium">
            Premium Event Technology Services
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light mb-6 tracking-tight">
            <span className="block text-white">GRAND NATION</span>
            <span className="block text-yellow-500 font-bold">EVENTS LTD</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-4 font-light max-w-3xl mx-auto">
            Sound • Lighting • Film
          </p>

          <p className="text-base md:text-lg text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            Your single point of accountability for integrated event technology solutions across Nairobi and beyond.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <button 
              onClick={() => { setCurrentPage('services'); scrollToTop(); }}
              className="px-8 py-4 bg-yellow-600 hover:bg-yellow-500 text-black font-medium rounded transition-all"
            >
              Explore Services
            </button>
            <button 
              onClick={() => { setCurrentPage('contact'); scrollToTop(); }}
              className="px-8 py-4 border border-yellow-600/40 hover:border-yellow-500 text-white font-medium rounded transition-all"
            >
              Request Quote
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto pt-12 border-t border-gray-800">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-yellow-500 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-500 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="relative py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              What We <span className="text-yellow-500 font-bold">Deliver</span>
            </h2>
            <p className="text-gray-500 text-lg">Comprehensive event technology solutions</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => {
              const IconComponent = service.icon;
              return (
                <div key={i} className="group">
                  <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 hover:border-yellow-600/50 rounded p-8 transition-all duration-300">
                    <IconComponent className="w-12 h-12 text-yellow-500 mb-6" />
                    <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">{service.desc}</p>
                    <ul className="space-y-2">
                      {service.details.slice(0, 3).map((detail, idx) => (
                        <li key={idx} className="text-sm text-gray-500 flex items-center">
                          <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-3" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => { setCurrentPage('services'); scrollToTop(); }}
              className="inline-flex items-center text-yellow-500 hover:text-yellow-400 font-medium transition-colors"
            >
              View All Services <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
                Why Choose <span className="text-yellow-500 font-bold">Grand Nation</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                We eliminate the complexity of coordinating multiple vendors by providing an integrated solution for all your event technology needs.
              </p>

              <div className="space-y-6">
                {[
                  { icon: Shield, title: "Single Point of Accountability", desc: "One vendor, one invoice, zero coordination hassles" },
                  { icon: Award, title: "Premium Equipment", desc: "Professional-grade gear with guaranteed backup systems" },
                  { icon: Users, title: "Expert Team", desc: "Experienced professionals dedicated to your event's success" },
                  { icon: Clock, title: "Reliable Service", desc: "On-time delivery and 24/7 technical support" }
                ].map((item, i) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={i} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-yellow-600/10 border border-yellow-600/30 rounded flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-yellow-500" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold mb-1">{item.title}</h3>
                        <p className="text-gray-500 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 rounded p-12">
              <h3 className="text-3xl font-bold text-black mb-4">Ready to Get Started?</h3>
              <p className="text-black/80 mb-8 text-lg">Let's create an unforgettable experience for your next event.</p>
              <button 
                onClick={() => { setCurrentPage('contact'); scrollToTop(); }}
                className="w-full px-8 py-4 bg-black hover:bg-gray-900 text-white font-medium rounded transition-all"
              >
                Request Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              Client <span className="text-yellow-500 font-bold">Testimonials</span>
            </h2>
            <p className="text-gray-500 text-lg">What our clients say about us</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded p-8">
                <div className="flex text-yellow-500 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-400 mb-6 leading-relaxed italic">"{t.text}"</p>
                <div className="border-t border-gray-800 pt-6">
                  <div className="text-white font-bold">{t.name}</div>
                  <div className="text-gray-500 text-sm">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  const ServicesPage = () => (
    <section className="relative py-32 px-6 min-h-screen bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-light text-white mb-4">
            Our <span className="text-yellow-500 font-bold">Services</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Comprehensive event technology solutions tailored to your needs
          </p>
        </div>

        <div className="space-y-24">
          {services.map((service, i) => {
            const IconComponent = service.icon;
            return (
              <div key={i} className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-600/10 border border-yellow-600/30 rounded mb-6">
                    <IconComponent className="w-8 h-8 text-yellow-500" />
                  </div>
                  <h2 className="text-4xl font-bold text-white mb-4">{service.title}</h2>
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed">{service.desc}</p>
                  
                  <div className="space-y-3">
                    {service.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center text-gray-300">
                        <CheckCircle className="w-5 h-5 text-yellow-500 mr-3 flex-shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                  <div className="aspect-video bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded flex items-center justify-center">
                    <IconComponent className="w-24 h-24 text-yellow-500/20" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-24 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded p-12 text-center">
          <Package className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Need a Custom Solution?</h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            We create bespoke packages for festivals, conferences, and large-scale productions.
          </p>
          <button 
            onClick={() => { setCurrentPage('contact'); scrollToTop(); }}
            className="px-8 py-4 bg-yellow-600 hover:bg-yellow-500 text-black font-medium rounded transition-all"
          >
            Discuss Your Needs
          </button>
        </div>
      </div>
    </section>
  );

  const PackagesPage = () => (
    <section className="relative py-32 px-6 min-h-screen bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-light text-white mb-4">
            Service <span className="text-yellow-500 font-bold">Packages</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Flexible solutions designed to match your event scale and budget
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <div 
              key={i} 
              className={`relative bg-gradient-to-b from-gray-900 to-black border ${
                pkg.popular ? 'border-yellow-500' : 'border-gray-800'
              } rounded p-8 ${pkg.popular ? 'md:scale-105' : ''}`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-yellow-600 text-black text-xs font-bold rounded-full">
                  MOST POPULAR
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <div className="text-yellow-500 font-bold text-lg mb-4">{pkg.price}</div>
                <p className="text-gray-500 text-sm">{pkg.ideal}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-gray-400 text-sm">
                    <CheckCircle className="w-4 h-4 text-yellow-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => { setCurrentPage('contact'); scrollToTop(); }}
                className={`w-full py-3 font-medium rounded transition-all ${
                  pkg.popular 
                    ? 'bg-yellow-600 hover:bg-yellow-500 text-black' 
                    : 'border border-yellow-600/40 hover:border-yellow-500 text-white'
                }`}
              >
                Get Quote
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const ContactPage = () => (
    <section className="relative py-32 px-6 min-h-screen bg-black">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-light text-white mb-4">
            Get In <span className="text-yellow-500 font-bold">Touch</span>
          </h1>
          <p className="text-gray-500 text-lg">
            Let's discuss how we can make your event exceptional
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded p-8">
            <h2 className="text-2xl font-bold text-white mb-8">Send Message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-black border border-gray-800 focus:border-yellow-600 rounded px-4 py-3 text-white outline-none transition-colors" 
                  placeholder="John Doe" 
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-black border border-gray-800 focus:border-yellow-600 rounded px-4 py-3 text-white outline-none transition-colors" 
                  placeholder="john@example.com" 
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Phone</label>
                <input 
                  type="tel" 
                  className="w-full bg-black border border-gray-800 focus:border-yellow-600 rounded px-4 py-3 text-white outline-none transition-colors" 
                  placeholder="+254 700 000 000" 
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Event Type</label>
                <select className="w-full bg-black border border-gray-800 focus:border-yellow-600 rounded px-4 py-3 text-white outline-none transition-colors">
                  <option>Corporate Event</option>
                  <option>Wedding</option>
                  <option>Festival/Concert</option>
                  <option>Private Party</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Message</label>
                <textarea 
                  rows={5} 
                  className="w-full bg-black border border-gray-800 focus:border-yellow-600 rounded px-4 py-3 text-white outline-none resize-none transition-colors" 
                  placeholder="Tell us about your event..." 
                />
              </div>
              <button 
                type="button" 
                className="w-full px-8 py-4 bg-yellow-600 hover:bg-yellow-500 text-black font-medium rounded transition-all"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded p-6">
              <Phone className="w-10 h-10 text-yellow-500 mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Phone</h3>
              <a href="tel:+254700000000" className="text-gray-400 hover:text-yellow-500 transition-colors">
                +254 700 000 000
              </a>
            </div>

            <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded p-6">
              <Mail className="w-10 h-10 text-yellow-500 mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Email</h3>
              <a href="mailto:info@grandnationevents.co.ke" className="text-gray-400 hover:text-yellow-500 transition-colors">
                info@grandnationevents.co.ke
              </a>
            </div>

            <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded p-6">
              <MapPin className="w-10 h-10 text-yellow-500 mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Location</h3>
              <p className="text-gray-400">
                Nairobi, Kenya<br />
                <span className="text-sm">Serving Nairobi & Kiambu County</span>
              </p>
            </div>

            <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded p-6">
              <Clock className="w-10 h-10 text-yellow-500 mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Business Hours</h3>
              <p className="text-gray-400 text-sm">
                Mon - Sat: 8:00 AM - 8:00 PM<br />
                Sunday: By Appointment
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const renderPage = () => {
    switch(currentPage) {
      case 'services': return <ServicesPage />;
      case 'packages': return <PackagesPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden relative">
      <canvas ref={canvasRef} className="fixed inset-0 z-0 opacity-20" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-xl border-b border-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => { setCurrentPage('home'); scrollToTop(); }}
          >
            <div className="w-10 h-10 bg-yellow-600 rounded flex items-center justify-center font-bold text-black">
              GN
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">GRAND NATION</h1>
              <p className="text-xs text-gray-500">Events Ltd</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {[
              { id: 'home', label: 'Home' },
              { id: 'services', label: 'Services' },
              { id: 'packages', label: 'Packages' },
              { id: 'contact', label: 'Contact' }
            ].map(item => (
              <button 
                key={item.id} 
                onClick={() => { setCurrentPage(item.id); scrollToTop(); }} 
                className={`text-sm font-medium transition-colors ${
                  currentPage === item.id ? 'text-yellow-500' : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <button 
              onClick={() => { setCurrentPage('contact'); scrollToTop(); }}
              className="px-6 py-2 bg-yellow-600 hover:bg-yellow-500 text-black text-sm font-medium rounded transition-all"
            >
              Get Quote
            </button>
          </div>

          <button 
            className="md:hidden text-white" 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-gray-900 p-6">
            {[
              { id: 'home', label: 'Home' },
              { id: 'services', label: 'Services' },
              { id: 'packages', label: 'Packages' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <button 
                key={item.id} 
                onClick={() => { setCurrentPage(item.id); setMenuOpen(false); scrollToTop(); }} 
                className="block w-full text-left py-3 text-gray-400 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      <main className="relative z-10 pt-20">{renderPage()}</main>

      {/* Footer */}
      <footer className="relative z-20 border-t border-gray-900 py-16 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-yellow-600 rounded flex items-center justify-center font-bold text-black">
                  GN
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">GRAND NATION</h3>
                  <p className="text-xs text-gray-500">Events Ltd</p>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Premium event technology services delivering excellence across Nairobi and beyond.
              </p>
              <div className="flex space-x-3">
                <a href="#" className="w-10 h-10 bg-gray-900 hover:bg-yellow-600 border border-gray-800 hover:border-yellow-600 rounded flex items-center justify-center transition-all group">
                  <Instagram className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-900 hover:bg-yellow-600 border border-gray-800 hover:border-yellow-600 rounded flex items-center justify-center transition-all group">
                  <Youtube className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-900 hover:bg-yellow-600 border border-gray-800 hover:border-yellow-600 rounded flex items-center justify-center transition-all group">
                  <Globe className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Services</h4>
              <ul className="space-y-3 text-gray-500 text-sm">
                <li className="hover:text-yellow-500 cursor-pointer transition-colors">Premium Sound Systems</li>
                <li className="hover:text-yellow-500 cursor-pointer transition-colors">Dynamic Lighting</li>
                <li className="hover:text-yellow-500 cursor-pointer transition-colors">Professional Videography</li>
                <li className="hover:text-yellow-500 cursor-pointer transition-colors">Event Photography</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-3 text-gray-500 text-sm">
                <li onClick={() => { setCurrentPage('home'); scrollToTop(); }} className="hover:text-yellow-500 cursor-pointer transition-colors">Home</li>
                <li onClick={() => { setCurrentPage('services'); scrollToTop(); }} className="hover:text-yellow-500 cursor-pointer transition-colors">Services</li>
                <li onClick={() => { setCurrentPage('packages'); scrollToTop(); }} className="hover:text-yellow-500 cursor-pointer transition-colors">Packages</li>
                <li onClick={() => { setCurrentPage('contact'); scrollToTop(); }} className="hover:text-yellow-500 cursor-pointer transition-colors">Contact</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <ul className="space-y-3 text-gray-500 text-sm">
                <li className="hover:text-yellow-500 transition-colors">+254 700 000 000</li>
                <li className="hover:text-yellow-500 transition-colors">info@grandnationevents.co.ke</li>
                <li>Nairobi, Kenya</li>
                <li className="text-xs pt-2">Mon - Sat: 8AM - 8PM</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">
              © 2024 Grand Nation Events Ltd. All rights reserved.
            </p>
            <p className="text-gray-700 text-xs">
              Sound • Lighting • Film
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GrandNationEvents;