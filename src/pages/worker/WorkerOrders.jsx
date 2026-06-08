import WorkerSidebar from '@/components/layout/WorkerSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Search, Bell, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useState } from 'react';

const tabs = ['New Orders', 'Preparing', 'On Delivery', 'Completed'];
const tabCounts = [31, 8, 2, 0];

const orders = [
  { id:'#FLR12498', customer:'John Doe', initials:'JD', items:3, total:'$47.07', time:'2 mins ago' },
  { id:'#FLR12455', customer:'Jane Smith', initials:'JS', items:2, total:'$32.50', time:'5 mins ago' },
  { id:'#FLR12454', customer:'Robert Brown', initials:'RB', items:4, total:'$55.20', time:'8 mins ago' },
  { id:'#FLR12453', customer:'Emily Davis', initials:'ED', items:1, total:'$18.99', time:'12 mins ago' },
];

const statusBoxes = [
  { label:'Pending', value:12, color:'text-yellow-400' },
  { label:'In Kitchen', value:8, color:'text-blue-400', icon:'🍳' },
  { label:'In Transit', value:5, color:'text-purple-400', icon:'🚗' },
  { label:'Delivered', value:124, color:'text-green-400', icon:'✓' },
];

export default function WorkerOrders() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <WorkerSidebar />
      <main className="flex-1 ml-[180px] flex flex-col">
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <h1 className="text-xl font-heading font-bold">Orders Management</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search orders..." className="bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary w-48" />
            </div>
            <button className="relative p-2 text-muted-foreground hover:text-foreground">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-bold text-primary">AB</div>
          </div>
        </div>

        <div className="flex-1 p-8 space-y-5">
          {/* Tabs */}
          <div className="flex items-center gap-2">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${activeTab === i ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground hover:text-foreground'}`}
              >
                {tab}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === i ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                  {tabCounts[i]}
                </span>
              </button>
            ))}
          </div>

          {/* Orders table */}
          <div className="rounded-xl border border-border overflow-hidden" style={{background:'hsl(90,12%,11%)'}}>
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="text-left p-4 font-medium">ORDER ID</th>
                  <th className="text-left p-4 font-medium">CUSTOMER</th>
                  <th className="text-left p-4 font-medium">ITEMS</th>
                  <th className="text-left p-4 font-medium">TOTAL</th>
                  <th className="text-left p-4 font-medium">TIME</th>
                  <th className="text-left p-4 font-medium">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orders.map(order => (
                  <tr key={order.id} className="text-sm hover:bg-accent/30 transition-colors">
                    <td className="p-4 text-primary font-medium">{order.id}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs text-primary font-bold">{order.initials}</div>
                        {order.customer}
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">{order.items} Items</td>
                    <td className="p-4 font-semibold text-primary">{order.total}</td>
                    <td className="p-4 text-xs text-muted-foreground">{order.time}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors">Accept</button>
                        <button className="text-xs border border-red-500/40 text-red-400 px-3 py-1.5 rounded-lg hover:bg-red-500/10 transition-colors">Reject</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex items-center justify-between px-4 py-3 border-t border-border">
              <span className="text-xs text-muted-foreground">Showing 1 to 4 of 48 new orders.</span>
              <div className="flex items-center gap-2">
                <button className="p-1.5 border border-border rounded text-muted-foreground"><ChevronLeft size={14} /></button>
                {[1,2,3].map(n=>(
                  <button key={n} className={`w-7 h-7 rounded text-xs ${n===1?'bg-primary text-primary-foreground':'border border-border text-muted-foreground'}`}>{n}</button>
                ))}
                <span className="text-muted-foreground">›</span>
                <button className="p-1.5 border border-border rounded text-muted-foreground"><ChevronRight size={14} /></button>
              </div>
            </div>
          </div>

          {/* Status summary */}
          <div className="grid grid-cols-4 gap-4">
            {statusBoxes.map(s => (
              <div key={s.label} className="rounded-xl border border-border p-4 flex items-center gap-3" style={{background:'hsl(90,12%,11%)'}}>
                <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.icon && <span className="mr-1">{s.icon}</span>}{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <DashboardFooter />
        
        {/* Floating add button */}
        <button className="fixed bottom-6 right-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg hover:bg-primary/90 transition-all">
          <Plus size={20} className="text-primary-foreground" />
        </button>
      </main>
    </div>
  );
}