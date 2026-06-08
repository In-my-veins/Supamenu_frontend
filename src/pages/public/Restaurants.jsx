import PublicNav from '@/components/layout/PublicNav';
import PublicFooter from '@/components/layout/PublicFooter';
import { Star, Clock, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const restaurants = [
  { id:1, name:'The Golden Spoon', cuisine:'Italian · Fine Dining · Pasta', rating:4.9, price:'$$$', time:'30-45 min', isOpen:true, image:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=280&fit=crop' },
  { id:2, name:'Spice Village', cuisine:'Indian · Authentic · Tandoor', rating:4.7, price:'$$', time:'20-30 min', isOpen:true, image:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=280&fit=crop' },
  { id:3, name:'Burger House', cuisine:'Fast Food · Burgers · Shakes', rating:4.5, price:'$', time:'15-25 min', isOpen:true, image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=280&fit=crop' },
  { id:4, name:'Ocean Delight', cuisine:'Seafood · Fresh · Premium', rating:4.8, price:'$$$$', time:'30-45 min', isOpen:false, image:'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=280&fit=crop' },
  { id:5, name:'Pizza Palace', cuisine:'Italian · Pizza · Wood-Fired', rating:4.6, price:'$$', time:'20-30 min', isOpen:true, image:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=280&fit=crop' },
  { id:6, name:'Green Bowl', cuisine:'Healthy · Vegan · Salads', rating:4.5, price:'$$', time:'15-25 min', isOpen:true, image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=280&fit=crop' },
];

const categories = ['All', 'Breakfast', 'Lunch', 'Supper', 'Fast Food', 'Nearby'];

export default function Restaurants() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="min-h-screen flex flex-col" style={{background:'hsl(90,15%,8%)'}}>
      <PublicNav />
      <main className="flex-1 pt-24 pb-12 px-8 max-w-6xl mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold text-foreground mb-2">Discover Local Culinary Gems</h1>
          <p className="text-muted-foreground text-sm">Hand-picked premium dining experiences delivered to your doorstep or reserved for your next evening out.</p>
        </div>

        {/* Filters row */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm transition-all ${activeCategory === cat ? 'bg-primary text-primary-foreground font-semibold' : 'border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 text-sm text-muted-foreground border border-border px-3 py-1.5 rounded-lg hover:text-foreground">
              <SlidersHorizontal size={14} /> Filters
            </button>
            <button className="flex items-center gap-2 text-sm text-muted-foreground border border-border px-3 py-1.5 rounded-lg hover:text-foreground">
              Sort: Recommended <ChevronDown size={14} />
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map(r => (
            <div key={r.id} className="rounded-xl overflow-hidden border border-border hover:border-primary/40 transition-all group" style={{background:'hsl(90,12%,11%)'}}>
              <div className="relative h-44 overflow-hidden">
                <img src={r.image} alt={r.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 px-2 py-1 rounded-full text-xs text-yellow-400">
                  <Star size={10} fill="currentColor" /> {r.rating}
                </div>
                <div className="absolute top-3 left-3 bg-black/60 px-2 py-1 rounded-full text-xs text-foreground/80">{r.price}</div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-1">{r.name}</h3>
                <p className="text-muted-foreground text-xs mb-3">{r.cuisine}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><Clock size={11} /> {r.time}</span>
                  <span className={`flex items-center gap-1 ${r.isOpen ? 'text-green-400' : 'text-red-400'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${r.isOpen ? 'bg-green-400' : 'bg-red-400'}`} />
                    {r.isOpen ? 'Open Now' : 'Closed'}
                  </span>
                </div>
                <Link to={`/customer/menu`} className="w-full block text-center border border-border text-foreground text-sm py-2 rounded-lg hover:bg-accent transition-all">
                  View Restaurant
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <button className="flex items-center gap-2 text-sm text-muted-foreground border border-border px-6 py-2.5 rounded-lg hover:text-foreground hover:border-foreground/30 transition-all">
            Load More Restaurants <ChevronDown size={14} />
          </button>
        </div>
      </main>

      <PublicFooter />
      {/* Floating cart button */}
      <button className="fixed bottom-6 right-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg hover:bg-primary/90 transition-all">
        <span className="text-primary-foreground text-lg">≡</span>
      </button>
    </div>
  );
}