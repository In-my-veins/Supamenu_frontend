import CustomerSidebar from '@/components/layout/CustomerSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Search, Star, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const categories = ['All', 'Lunch', 'Supper', 'Drinks', 'Desserts'];

const menuItems = [
  { id:1, name:'Premium Ribeye Steak', desc:'28-day aged wagyu beef, san madan marinated bone, marrow and truffle mash.', price:42.99, rating:4.6, image:'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop', category:'Supper' },
  { id:2, name:'Caesar Salad', desc:'Crisp romaine, sourdough croutons, shaved parmesan.', price:18.50, rating:4.9, image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop', category:'Lunch', tag:'Vegetarian' },
  { id:3, name:'Grilled Chicken', desc:'Organic free-range chicken with lemon-herb butter.', price:24.90, rating:4.0, image:'https://images.unsplash.com/photo-1598103442097-8b74394b95c1?w=400&h=300&fit=crop', category:'Supper' },
  { id:4, name:'Pasta Alfredo', desc:'Handmade fettucine in a rich parmesan cream sauce.', price:21.00, rating:4.7, image:'https://images.unsplash.com/photo-1527324688151-0e627063f2b1?w=400&h=300&fit=crop', category:'Lunch' },
  { id:5, name:'Signature Burger', desc:'Dry-aged beef, caramelized onions, smoked gouda.', price:22.50, rating:4.0, image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', category:'Lunch' },
  { id:6, name:'Truffle Risotto', desc:'Arborio rice, black truffle, parmesan reggiano.', price:32.00, rating:4.8, image:'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop', category:'Supper' },
];

export default function CustomerMenu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState([]);

  const filtered = activeCategory === 'All' ? menuItems : menuItems.filter(m => m.category === activeCategory);

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === item.id);
      if (exists) return prev.map(i => i.id === item.id ? {...i, qty: i.qty + 1} : i);
      return [...prev, {...item, qty: 1}];
    });
  };

  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <CustomerSidebar />
      <main className="flex-1 ml-[180px] flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <h1 className="text-xl font-heading font-bold text-primary">Our Menu</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search menu here..." className="bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary w-52" />
            </div>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-xs font-bold">JD</div>
          </div>
        </div>

        <div className="flex-1 p-8">
          {/* Category tabs */}
          <div className="flex items-center gap-2 mb-8 border-b border-border pb-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeCategory === cat ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {filtered.map(item => (
              <div key={item.id} className="rounded-xl overflow-hidden border border-border hover:border-primary/40 transition-all group cursor-pointer" style={{background:'hsl(90,12%,11%)'}}>
                <div className="relative h-40 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {item.tag && (
                    <span className="absolute top-2 right-2 bg-green-600/90 text-white text-xs px-2 py-0.5 rounded">{item.tag}</span>
                  )}
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 px-2 py-0.5 rounded-full text-xs text-yellow-400">
                    <Star size={9} fill="currentColor" /> {item.rating}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm text-foreground mb-1">{item.name}</h3>
                  <p className="text-muted-foreground text-xs mb-3 line-clamp-2">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-bold text-base">${item.price}</span>
                    <button onClick={() => addToCart(item)} className="btn-gold text-xs px-3 py-1.5 rounded-lg">Add</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="mt-8 flex items-center gap-2 text-primary text-sm hover:underline">
            Explore more menu <ArrowRight size={14} />
          </button>
        </div>

        <div className="px-8 mb-4">
          <button className="w-full btn-gold py-3 rounded-xl font-semibold">Book Table</button>
        </div>

        <DashboardFooter />
      </main>
    </div>
  );
}