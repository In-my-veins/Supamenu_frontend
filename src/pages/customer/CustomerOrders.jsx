import CustomerSidebar from '@/components/layout/CustomerSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Bell, Search, RotateCcw, Star, AlertCircle, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const activeOrder = {
  restaurant: 'Le Grand Bistro',
  orderId: '#FLV-88278',
  items: 3,
  status: 'preparing',
  steps: ['CONFIRMED', 'RECEIVED', 'PREPARING', 'DELIVERY', 'DELIVERED'],
  activeStep: 2,
};

const pastOrders = [
  { id:'#FLV-88270', restaurant:'The Crust & Co.', total:'$42.00', items:3, date:'Oct 23, 2024 - 13:05 PM', status:'delivered', image:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=160&fit=crop' },
  { id:'#FLV-88265', restaurant:'Sakura Zen', total:'$89.50', items:5, date:'Oct 21, 2024 - 07:15 PM', status:'delivered', image:'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=200&h=160&fit=crop' },
  { id:'#FLV-88260', restaurant:'Maison de Boeuf', total:'$56.00', items:1, date:'Oct 18, 2024 - 08:30 ...', status:'cancelled', image:'https://images.unsplash.com/photo-1558030006-450675393462?w=200&h=160&fit=crop' },
];

const recommendations = [
  { name:'Lumiere Gastronomy', date:'Oct 24, 2024', items:2, total:'$84.50', tag:'New', image:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=200&h=120&fit=crop' },
  { name:'Saffron & Silk', date:'Oct 18, 2024', items:5, total:'$100.20', tag:'Save', image:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&h=120&fit=crop' },
];

const statusColors = { delivered: 'status-delivered', cancelled: 'status-cancelled', preparing: 'status-preparing' };

export default function CustomerOrders() {
  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <CustomerSidebar />
      <main className="flex-1 ml-[180px] flex flex-col">
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <h1 className="text-xl font-heading font-bold">Orders History</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search orders..." className="bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary w-52" />
            </div>
            <button className="relative p-2 text-muted-foreground hover:text-foreground">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-xs font-bold">JD</div>
          </div>
        </div>

        <div className="flex-1 p-8 space-y-6">
          {/* Active order */}
          <div>
            <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-primary rounded-full inline-block" />
              Active Order
            </h2>
            <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=80&h=80&fit=crop" alt="" className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <div className="font-semibold text-sm">{activeOrder.restaurant}</div>
                      <div className="text-xs text-muted-foreground">{activeOrder.orderId} · {activeOrder.items} Items</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="status-preparing text-xs px-3 py-1 rounded-full uppercase font-medium">PREPARING</span>
                      <Link to="/customer/tracking" className="btn-gold text-xs px-4 py-1.5 rounded-lg">View Details</Link>
                    </div>
                  </div>
                  {/* Progress */}
                  <div className="flex items-center gap-1 mt-3">
                    {activeOrder.steps.map((step, i) => (
                      <div key={step} className="flex items-center flex-1">
                        <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${i <= activeOrder.activeStep ? 'bg-primary' : 'bg-border'}`} />
                        <div className={`flex-1 h-0.5 ${i < activeOrder.activeStep ? 'bg-primary' : 'bg-border'}`} />
                        {i === activeOrder.steps.length - 1 && null}
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-1 mt-1">
                    {activeOrder.steps.map((step, i) => (
                      <div key={step} className={`flex-1 text-center text-xs ${i <= activeOrder.activeStep ? 'text-primary' : 'text-muted-foreground'}`} style={{fontSize:'9px'}}>{step}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Past orders */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <span className="w-1 h-4 bg-primary rounded-full inline-block" />
                Past Orders
              </h2>
              <button className="flex items-center gap-1 text-xs text-muted-foreground border border-border px-3 py-1.5 rounded-lg hover:text-foreground">
                <Filter size={12} /> Filter
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {pastOrders.map(order => (
                <div key={order.id} className="rounded-xl overflow-hidden border border-border" style={{background:'hsl(90,12%,11%)'}}>
                  <div className="relative">
                    <img src={order.image} alt={order.restaurant} className="w-full h-36 object-cover" />
                    <span className={`absolute top-2 right-2 text-xs px-2 py-0.5 rounded uppercase font-medium ${statusColors[order.status]}`}>{order.status}</span>
                  </div>
                  <div className="p-4">
                    <div className="font-semibold text-sm mb-1">{order.restaurant}</div>
                    <div className="text-primary font-bold text-base mb-1">{order.total}</div>
                    <div className="text-xs text-muted-foreground mb-1">{order.items} Items</div>
                    <div className="text-xs text-muted-foreground mb-3">{order.date}</div>
                    <div className="flex gap-2">
                      <button className="flex-1 flex items-center justify-center gap-1 text-xs border border-border py-1.5 rounded-lg hover:bg-accent">
                        <RotateCcw size={11} /> Reorder
                      </button>
                      {order.status === 'delivered' ? (
                        <button className="flex-1 flex items-center justify-center gap-1 text-xs border border-border py-1.5 rounded-lg hover:bg-accent">
                          <Star size={11} /> Rate Order
                        </button>
                      ) : (
                        <button className="flex-1 flex items-center justify-center gap-1 text-xs border border-border py-1.5 rounded-lg hover:bg-accent">
                          <AlertCircle size={11} /> Support
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="space-y-3">
            {recommendations.map(r => (
              <div key={r.name} className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/30 cursor-pointer transition-all" style={{background:'hsl(90,12%,11%)'}}>
                <img src={r.image} alt={r.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm">{r.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${r.tag === 'New' ? 'bg-primary/20 text-primary' : 'bg-green-500/20 text-green-400'}`}>{r.tag}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">{r.date} · {r.items} Items · {r.total}</div>
                  <button className="mt-2 text-xs text-primary hover:underline">Try this new menu</button>
                </div>
                <span className="text-muted-foreground">›</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-8 mb-4">
          <button className="w-full btn-gold py-3 rounded-xl font-semibold">Book Table</button>
        </div>
        <DashboardFooter />
      </main>
    </div>
  );
}