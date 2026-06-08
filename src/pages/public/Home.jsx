import PublicNav from '@/components/layout/PublicNav';
import PublicFooter from '@/components/layout/PublicFooter';
import { Link } from 'react-router-dom';
import { Utensils, Calendar, Truck, Shield } from 'lucide-react';

const cuisines = [
  { name: 'Italian', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&h=200&fit=crop' },
  { name: 'Fast Food', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' },
  { name: 'Indian', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&h=200&fit=crop' },
  { name: 'Desserts', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200&h=200&fit=crop' },
  { name: 'Chinese', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=200&h=200&fit=crop' },
  { name: 'Drinks', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=200&h=200&fit=crop' },
];

const features = [
  { icon: Utensils, label: 'Wide Choices', desc: 'Choose from a variety of top restaurants.' },
  { icon: Calendar, label: 'Easy Booking', desc: 'Book a table in advance easily.' },
  { icon: Truck, label: 'Fast Delivery', desc: 'Quick delivery at your doorstep.' },
  { icon: Shield, label: 'Secure Payment', desc: 'Your payment is safe and secure.' },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col" style={{background:'hsl(90,15%,8%)'}}>
      <PublicNav />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&h=900&fit=crop"
            alt="hero"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0" style={{background:'linear-gradient(to bottom, rgba(15,20,12,0.6) 0%, rgba(15,20,12,0.85) 100%)'}} />
        </div>
        <div className="relative z-10 text-center px-8 max-w-4xl mx-auto pt-20">
          <h1 className="text-6xl md:text-8xl font-heading font-bold text-foreground leading-tight mb-6">
            Good Food<br />
            <span className="text-primary">Great Moments</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-xl mx-auto">
            Discover the best restaurants and delicious food.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/restaurants" className="btn-gold px-8 py-3 rounded-lg text-base font-semibold">
              Explore Restaurants
            </Link>
            <Link to="/login" className="px-8 py-3 rounded-lg text-base font-semibold border border-border text-foreground hover:bg-accent transition-all">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-8 max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-heading font-bold text-center mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map(f => {
            const Icon = f.icon;
            return (
              <div key={f.label} className="flex flex-col items-center text-center gap-4">
                <div className="w-14 h-14 rounded-full border border-border flex items-center justify-center">
                  <Icon size={24} className="text-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-sm">{f.label}</div>
                  <div className="text-muted-foreground text-xs mt-1">{f.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Cuisines */}
      <section className="py-12 px-8 max-w-6xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-heading font-bold">Popular Cuisines</h2>
          <a href="#" className="text-primary text-sm hover:underline">View All</a>
        </div>
        <div className="flex items-center gap-6 overflow-x-auto pb-2">
          {cuisines.map(c => (
            <div key={c.name} className="flex flex-col items-center gap-3 flex-shrink-0 cursor-pointer group">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-border group-hover:border-primary transition-all">
                <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">{c.name}</span>
            </div>
          ))}
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}