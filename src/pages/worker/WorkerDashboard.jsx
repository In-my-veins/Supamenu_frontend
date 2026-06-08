import WorkerSidebar from '@/components/layout/WorkerSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Search, Bell, Utensils, BookOpen, MessageSquare, X, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const topStats = [
  { label:'breakfast orders', value:'12', sub:'↑ +15% from breakfast', icon: Utensils },
  { label:'table orders', value:'04', sub:'● Next at 12:33 PM', icon: BookOpen },
  { label:'Messages', value:'08', sub:'12 urgent notes', icon: MessageSquare },
];

const recentOrders = [
  { id:'#FLR12456', customer:'John Doe', initials:'JD', items:3, total:'$47.87', status:'preparing' },
  { id:'#FLR12455', customer:'Jane Smith', initials:'JS', items:2, total:'$32.50', status:'late' },
  { id:'#FLR12454', customer:'Robert Brown', initials:'RB', items:4, total:'$35.20', status:'late' },
];

export default function WorkerDashboard() {
  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <WorkerSidebar />
      <main className="flex-1 ml-[180px] flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <div>
            <h1 className="text-xl font-heading font-bold">Welcome, <span className="text-primary">Alex!</span></h1>
            <p className="text-xs text-muted-foreground mt-0.5">Here's what's happening today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search orders..." className="bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary w-48" />
            </div>
            <button className="relative p-2 text-muted-foreground hover:text-foreground">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-xs font-bold">AX</div>
          </div>
        </div>

        <div className="flex-1 p-8 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {topStats.map(s => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon size={16} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{s.sub}</span>
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-1">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              );
            })}
          </div>

          {/* Recent orders */}
          <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-semibold">Recent Orders</h2>
              <Link to="/worker/orders" className="text-primary text-xs hover:underline">View All Records</Link>
            </div>
            <table className="w-full">
              <thead>
                <tr className="text-xs text-muted-foreground border-b border-border">
                  <th className="text-left pb-3 font-medium">Order ID</th>
                  <th className="text-left pb-3 font-medium">Customer</th>
                  <th className="text-left pb-3 font-medium">Items</th>
                  <th className="text-left pb-3 font-medium">Total</th>
                  <th className="text-left pb-3 font-medium">Status</th>
                  <th className="text-left pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentOrders.map(order => (
                  <tr key={order.id} className="text-sm">
                    <td className="py-3 text-primary font-medium text-xs">{order.id}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs text-primary font-bold">{order.initials}</div>
                        <span className="text-sm">{order.customer}</span>
                      </div>
                    </td>
                    <td className="py-3 text-muted-foreground text-xs">{order.items} Items</td>
                    <td className="py-3 font-semibold text-sm">{order.total}</td>
                    <td className="py-3">
                      {order.status === 'preparing' ? (
                        <span className="status-preparing text-xs px-2 py-1 rounded-full uppercase font-medium">PREPARING</span>
                      ) : (
                        <span className="status-transit text-xs px-2 py-1 rounded-full uppercase font-medium flex items-center gap-1 w-fit">
                          <AlertCircle size={10} /> Late
                        </span>
                      )}
                    </td>
                    <td className="py-3">
                      <button className="text-xs border border-red-500/30 text-red-400 px-3 py-1 rounded-lg hover:bg-red-500/10">Reject</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary text-xl font-bold">78%</div>
                <div>
                  <div className="font-semibold text-sm">Kitchen Capacity</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Current load: High. Estimated delay: 10-15m</div>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-border p-5 flex items-center justify-between" style={{background:'hsl(90,12%,11%)'}}>
              <div>
                <div className="font-semibold text-sm">Shift Timer</div>
                <div className="text-xs text-muted-foreground mt-0.5">Ongoing: 04h 22m</div>
              </div>
              <button className="btn-gold text-xs px-4 py-2 rounded-lg">Take Break</button>
            </div>
          </div>
        </div>

        <DashboardFooter />
      </main>
    </div>
  );
}