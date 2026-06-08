import AdminSidebar from '@/components/layout/AdminSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Search, Bell, MoreVertical, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const stats = [
  { label:'Total Orders', value:'125', sub:'+12% from yesterday', icon:'📦' },
  { label:'Reservations', value:'32', sub:'4 pending approval', icon:'📅' },
  { label:"Today's Sales", value:'$2,450', sub:'Peak hour: 19:00', icon:'💰' },
  { label:'Active Workers', value:'8', sub:'All shifts covered', icon:'👥' },
];

const salesData = [
  { day:'Mon', sales: 1200 }, { day:'Tue', sales: 900 }, { day:'Wed', sales: 1400 },
  { day:'Thu', sales: 1800 }, { day:'Fri', sales: 2400 }, { day:'Sat', sales: 1600 }, { day:'Sun', sales: 1000 },
];

const popularItems = [
  { name:'Grilled Ribeye', orders:'45 orders today', price:'$42', image:'https://images.unsplash.com/photo-1558030006-450675393462?w=60&h=60&fit=crop' },
  { name:'Truffle Pasta', orders:'38 orders today', price:'$28', image:'https://images.unsplash.com/photo-1527324688151-0e627063f2b1?w=60&h=60&fit=crop' },
  { name:"Chef's Salad", orders:'32 orders today', price:'$19', image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=60&h=60&fit=crop' },
  { name:'Old Fashioned', orders:'28 orders today', price:'$16', image:'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=60&h=60&fit=crop' },
];

const recentOrders = [
  { id:'#FLR2456', customer:'Jane Smith', items:'3 Items', total:'$112.50', status:'preparing' },
  { id:'#FLR2455', customer:'Mark Johnson', items:'2 Items', total:'$45.00', status:'on_the_way' },
  { id:'#FLR2454', customer:'Robert Brown', items:'5 Items', total:'$210.00', status:'delivered' },
];

const statusLabels = { preparing:'Preparing', on_the_way:'On Delivery', delivered:'Completed' };
const statusColors = { preparing:'status-preparing', on_the_way:'status-transit', delivered:'status-delivered' };

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <AdminSidebar />
      <main className="flex-1 ml-[200px] flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <h1 className="text-xl font-heading font-bold">Dashboard Overview</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search analytics..." className="bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary w-56" />
            </div>
            <button className="p-2 text-muted-foreground hover:text-foreground relative">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-xs font-bold">A</div>
          </div>
        </div>

        <div className="flex-1 p-8 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            {stats.map(s => (
              <div key={s.label} className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-2xl">{s.icon}</span>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
                <div className="text-xs text-green-400 mt-1 flex items-center gap-1"><TrendingUp size={10} />{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Chart + Popular items */}
          <div className="grid grid-cols-3 gap-6">
            {/* Sales chart */}
            <div className="col-span-2 rounded-xl border border-border p-6" style={{background:'hsl(90,12%,11%)'}}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary" /> Sales
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={salesData} barSize={32}>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'hsl(60,5%,55%)', fontSize:12}} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{background:'hsl(90,12%,11%)', border:'1px solid hsl(90,8%,18%)', borderRadius:'8px', color:'white', fontSize:'12px'}}
                    cursor={{fill:'rgba(255,255,255,0.05)'}}
                  />
                  <Bar dataKey="sales" fill="hsl(38,50%,40%)" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Popular items */}
            <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold">Popular Items</h2>
              </div>
              <div className="space-y-3">
                {popularItems.map(item => (
                  <div key={item.name} className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-foreground truncate">{item.name}</div>
                      <div className="text-xs text-muted-foreground">{item.orders}</div>
                    </div>
                    <div className="text-primary text-xs font-bold">{item.price}</div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 border border-primary text-primary text-xs py-2.5 rounded-lg hover:bg-primary/10 transition-all font-medium">
                View All Menu
              </button>
            </div>
          </div>

          {/* Recent orders */}
          <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-semibold">Recent Orders</h2>
              <button className="text-primary text-xs hover:underline">View All</button>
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
                    <td className="py-3 text-primary font-medium">{order.id}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs text-primary font-bold">
                          {order.customer.split(' ').map(n=>n[0]).join('')}
                        </div>
                        {order.customer}
                      </div>
                    </td>
                    <td className="py-3 text-muted-foreground">{order.items}</td>
                    <td className="py-3 text-primary font-semibold">{order.total}</td>
                    <td className="py-3">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColors[order.status]}`}>
                        {statusLabels[order.status]}
                      </span>
                    </td>
                    <td className="py-3">
                      <button className="p-1 text-muted-foreground hover:text-foreground"><MoreVertical size={15} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <DashboardFooter />
      </main>
    </div>
  );
}