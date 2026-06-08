import AdminSidebar from '@/components/layout/AdminSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Plus, Search, Bell, Pencil, Trash2, Star } from 'lucide-react';
import { useState } from 'react';

const categories = ['All', 'Breakfast', 'Lunch', 'Supper', 'Drinks', 'Desserts', 'Specials'];

const menuItems = [
  { id:1, name:'Premium Ribeye Steak', category:'Supper', price:42.99, rating:4.6, orders:45, available:true, image:'https://images.unsplash.com/photo-1558030006-450675393462?w=200&h=150&fit=crop' },
  { id:2, name:'Truffle Risotto', category:'Supper', price:32.00, rating:4.8, orders:38, available:true, image:'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=200&h=150&fit=crop' },
  { id:3, name:'Caesar Salad', category:'Lunch', price:18.50, rating:4.9, orders:32, available:true, image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=150&fit=crop' },
  { id:4, name:'Pasta Alfredo', category:'Lunch', price:21.00, rating:4.7, orders:29, available:true, image:'https://images.unsplash.com/photo-1527324688151-0e627063f2b1?w=200&h=150&fit=crop' },
  { id:5, name:'Old Fashioned', category:'Drinks', price:16.00, rating:4.5, orders:28, available:false, image:'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=200&h=150&fit=crop' },
  { id:6, name:'Signature Burger', category:'Lunch', price:22.50, rating:4.0, orders:25, available:true, image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=150&fit=crop' },
];

export default function AdminMenu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? menuItems : menuItems.filter(m => m.category === activeCategory);

  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <AdminSidebar />
      <main className="flex-1 ml-[200px] flex flex-col">
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <h1 className="text-xl font-heading font-bold">Menu Management</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search menu items..." className="bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary w-52" />
            </div>
            <button className="relative p-2 text-muted-foreground"><Bell size={18} /></button>
            <button className="btn-gold flex items-center gap-2 text-sm px-4 py-2 rounded-lg"><Plus size={14} /> Add Item</button>
          </div>
        </div>

        <div className="flex-1 p-8">
          {/* Category tabs */}
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-lg text-sm transition-all ${activeCategory === cat ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground hover:text-foreground hover:bg-accent'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {filtered.map(item => (
              <div key={item.id} className="rounded-xl border border-border overflow-hidden hover:border-primary/30 transition-all" style={{background:'hsl(90,12%,11%)'}}>
                <div className="relative h-36 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  {!item.available && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="text-xs text-red-400 font-medium bg-red-500/20 px-2 py-1 rounded">Unavailable</span>
                    </div>
                  )}
                  <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/60 px-2 py-0.5 rounded-full text-xs text-yellow-400">
                    <Star size={9} fill="currentColor" /> {item.rating}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-sm">{item.name}</h3>
                    <span className="text-primary font-bold text-sm">${item.price}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mb-3">{item.category} · {item.orders} orders today</div>
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-1.5 text-xs border border-border py-1.5 rounded-lg hover:bg-accent transition-all">
                      <Pencil size={11} /> Edit
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 text-xs border border-red-500/30 text-red-400 py-1.5 rounded-lg hover:bg-red-500/10 transition-all">
                      <Trash2 size={11} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <DashboardFooter />
      </main>
    </div>
  );
}