import CustomerSidebar from '@/components/layout/CustomerSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Bell, Search, ShoppingCart, Star, ArrowRight, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Active Orders', value: '03', sub: '+2 this week' },
  { label: 'Reservations', value: '01', sub: 'Tonight @ 8PM' },
  { label: 'Loyalty Points', value: '1,250', sub: 'Gold Member' },
];

const suggestions = [
  {
    tag: 'NEW SEASONAL MENU', title: 'Le Jardin de Provence', desc: "Experience the refined flavors of Southern France with our exclusive 7-85plu tasting journey",
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&h=300&fit=crop'
  },
];

const quickItems = [
  { label: 'Midnight Cravings', sub: '24/7 Delivery Available', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&h=80&fit=crop' },
  { label: 'Vintage Cellar', sub: 'Rare Collection Access', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=100&h=80&fit=crop' },
];

const trackingSteps = [
  { label: 'Confirmed', done: true },
  { label: 'Preparing', done: true },
  { label: 'On the Way', done: false },
  { label: 'Delivered', done: false },
];

export default function CustomerDashboard() {
  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <CustomerSidebar />
      <main className="flex-1 ml-[180px] flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <h1 className="text-xl font-heading font-bold">Welcome back, <span className="text-primary">John</span></h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search culinary delights..." className="bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary w-56" />
            </div>
            <button className="relative p-2 text-muted-foreground hover:text-foreground">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-xs font-bold">J</div>
          </div>
        </div>

        <div className="flex-1 p-8 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map(s => (
              <div key={s.label} className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
                <div className="text-muted-foreground text-xs mb-1">{s.sub}</div>
                <div className="text-3xl font-bold text-foreground">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Curated selection */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-primary text-xs font-semibold uppercase tracking-wider mb-0.5">Curated For You</div>
                <h2 className="text-xl font-heading font-bold">The Connoisseur's Selection</h2>
              </div>
              <Link to="/customer/menu" className="text-primary text-sm hover:underline flex items-center gap-1">
                View All Suggestions <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {/* Main feature card */}
              <div className="col-span-2 relative rounded-xl overflow-hidden h-52 group cursor-pointer">
                <img src={suggestions[0].image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0" style={{background:'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%)'}} />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-primary text-xs font-semibold bg-primary/20 px-2 py-0.5 rounded">{suggestions[0].tag}</span>
                  <h3 className="text-white font-heading font-bold text-xl mt-2">{suggestions[0].title}</h3>
                  <p className="text-white/60 text-xs mt-1 line-clamp-2">{suggestions[0].desc}</p>
                  <div className="flex gap-2 mt-3">
                    <button className="btn-gold text-xs px-4 py-1.5 rounded-lg">Book Now</button>
                    <button className="border border-white/30 text-white text-xs px-4 py-1.5 rounded-lg hover:bg-white/10">Explore Menu</button>
                  </div>
                </div>
              </div>

              {/* Side cards */}
              <div className="flex flex-col gap-3">
                {quickItems.map(qi => (
                  <div key={qi.label} className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/30 cursor-pointer transition-all" style={{background:'hsl(90,12%,11%)'}}>
                    <img src={qi.image} alt={qi.label} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-foreground">{qi.label}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{qi.sub}</div>
                    </div>
                  </div>
                ))}
                <div className="flex items-center gap-3 p-3 rounded-xl border border-primary/30 bg-primary/10 cursor-pointer">
                  <div className="w-14 h-14 rounded-lg bg-primary/20 flex items-center justify-center">
                    <span className="text-primary text-xl">🎁</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-primary">Gift Card</div>
                    <div className="text-xs text-muted-foreground mt-0.5">Share the Flavor</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live order status */}
          <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs text-muted-foreground">Live Order Status</div>
                <div className="text-xs text-muted-foreground mt-0.5">Order #FLV-88291 from "The Grill Master"</div>
              </div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock size={12} />
                ESTIMATED DELIVERY<br />20 – 20 MIN
              </div>
            </div>
            <div className="flex items-center gap-2">
              {trackingSteps.map((step, i) => (
                <div key={step.label} className="flex-1 flex flex-col items-center">
                  <div className={`w-4 h-4 rounded-full border-2 ${step.done ? 'bg-primary border-primary' : 'border-muted-foreground bg-transparent'} mb-2`} />
                  {i < trackingSteps.length - 1 && (
                    <div className="absolute" />
                  )}
                  <div className={`text-xs ${step.done ? 'text-primary' : 'text-muted-foreground'}`}>{step.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 relative h-1 bg-border rounded-full">
              <div className="absolute left-0 top-0 h-1 bg-primary rounded-full" style={{width:'50%'}} />
            </div>
          </div>
        </div>

        <DashboardFooter />
      </main>

      {/* Floating cart */}
      <button className="fixed bottom-6 right-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
        <ShoppingCart size={18} className="text-primary-foreground" />
      </button>
    </div>
  );
}