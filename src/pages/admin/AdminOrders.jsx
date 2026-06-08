import AdminSidebar from '@/components/layout/AdminSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { MoreVertical, Download, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const stats = [
  { label:'LIVE ORDERS', value:'24', sub:'now', color:'text-foreground' },
  { label:'AVG PREP TIME', value:'18m', sub:'4m', color:'text-foreground' },
  { label:'REVENUE (TODAY)', value:'$3.2k', sub:'4%↑', color:'text-foreground' },
  { label:'DRIVER STATUS', value:'12/15', sub:'Active', color:'text-foreground' },
];

const orders = [
  { id:'#FL-9283', customer:'Julianne Deville', initials:'JD', date:'Oct 24, 2024 › 19:43', status:'preparing', amount:'$142.50' },
  { id:'#FL-9282', customer:'Marcus Aurel', initials:'MA', date:'Oct 24, 2024 › 19:35', status:'pending', amount:'$89.00' },
  { id:'#FL-9281', customer:'Elena Rodriguez', initials:'ER', date:'Oct 24, 2024 › 19:12', status:'cancelled', amount:'$210.30' },
  { id:'#FL-9280', customer:'Sarah Waters', initials:'SW', date:'Oct 24, 2024 › 18:55', status:'delivered', amount:'$56.00' },
];

const statusOptions = ['All Status', 'Preparing', 'Pending', 'Delivered', 'Cancelled'];

export default function AdminOrders() {
  const [statusFilter, setStatusFilter] = useState('All Status');

  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <AdminSidebar />
      <main className="flex-1 ml-[200px] flex flex-col">
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <div>
            <h1 className="text-xl font-heading font-bold">Order Management</h1>
            <p className="text-muted-foreground text-xs mt-0.5">Monitor and manage all guest culinary requests.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 border border-border text-sm text-muted-foreground px-4 py-2 rounded-lg hover:text-foreground hover:bg-accent">
              <Download size={14} /> Export CSV
            </button>
            <button className="flex items-center gap-2 btn-gold text-sm px-4 py-2 rounded-lg">
              <Plus size={14} /> New Manual Order
            </button>
          </div>
        </div>

        <div className="flex-1 p-8 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            {stats.map(s => (
              <div key={s.label} className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
                <div className="text-xs text-muted-foreground font-semibold tracking-wider mb-1">{s.label}</div>
                <div className="text-3xl font-bold text-foreground">{s.value} <span className="text-sm text-muted-foreground font-normal">{s.sub}</span></div>
              </div>
            ))}
          </div>

          {/* Kitchen load */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
              <h3 className="text-sm font-semibold mb-4">Kitchen Load</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1.5"><span className="text-muted-foreground">Hot Kitchen</span><span className="text-foreground">85% Capacity</span></div>
                  <div className="h-2 bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full" style={{width:'85%'}} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5"><span className="text-muted-foreground">Pastry Station</span><span className="text-foreground">42% Capacity</span></div>
                  <div className="h-2 bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{width:'42%'}} />
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-border p-5 flex items-center justify-between" style={{background:'hsl(90,12%,11%)'}}>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Success Rate</div>
                <div className="text-xs text-muted-foreground">Last 24 hours</div>
                <div className="text-4xl font-bold text-foreground mt-2">99.4%</div>
                <div className="text-green-400 text-xs mt-1">↑ +9.2%</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Avg Completion</div>
                <div className="text-3xl font-bold text-primary mt-1">18m</div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3 flex-wrap">
            {statusOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setStatusFilter(opt)}
                className={`px-4 py-1.5 rounded-lg text-sm transition-all ${statusFilter === opt ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground hover:text-foreground'}`}
              >
                {opt}
              </button>
            ))}
            <div className="ml-auto flex gap-2">
              <button className="border border-border text-xs text-muted-foreground px-3 py-1.5 rounded-lg hover:text-foreground">Print Receipts</button>
              <button className="border border-border text-xs text-muted-foreground px-3 py-1.5 rounded-lg hover:text-foreground">Mark Ready</button>
              <button className="border border-border text-xs text-muted-foreground px-3 py-1.5 rounded-lg hover:text-foreground">Reset Filters</button>
            </div>
          </div>

          {/* Orders table */}
          <div className="rounded-xl border border-border overflow-hidden" style={{background:'hsl(90,12%,11%)'}}>
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="text-left p-4 font-medium w-8"><input type="checkbox" className="accent-primary" /></th>
                  <th className="text-left p-4 font-medium">ORDER ID</th>
                  <th className="text-left p-4 font-medium">CUSTOMER NAME</th>
                  <th className="text-left p-4 font-medium">DATE & TIME</th>
                  <th className="text-left p-4 font-medium">STATUS</th>
                  <th className="text-left p-4 font-medium">TOTAL AMOUNT</th>
                  <th className="text-left p-4 font-medium">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orders.map(order => (
                  <tr key={order.id} className="text-sm hover:bg-accent/30 transition-colors">
                    <td className="p-4"><input type="checkbox" className="accent-primary" /></td>
                    <td className="p-4 text-primary font-medium">{order.id}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs text-primary font-bold">{order.initials}</div>
                        {order.customer}
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground text-xs">{order.date}</td>
                    <td className="p-4">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium uppercase ${
                        order.status === 'preparing' ? 'status-preparing' :
                        order.status === 'delivered' ? 'status-delivered' :
                        order.status === 'cancelled' ? 'status-cancelled' : 'status-pending'
                      }`}>{order.status}</span>
                    </td>
                    <td className="p-4 text-primary font-semibold">{order.amount}</td>
                    <td className="p-4">
                      <button className="p-1 text-muted-foreground hover:text-foreground"><MoreVertical size={15} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {/* Pagination */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-border">
              <span className="text-xs text-muted-foreground">Showing 4 of 128 orders</span>
              <div className="flex items-center gap-2">
                <button className="p-1.5 border border-border rounded text-muted-foreground hover:text-foreground"><ChevronLeft size={14} /></button>
                {[1,2,3].map(n => (
                  <button key={n} className={`w-7 h-7 rounded text-xs ${n===1 ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground hover:text-foreground'}`}>{n}</button>
                ))}
                <button className="p-1.5 border border-border rounded text-muted-foreground hover:text-foreground"><ChevronRight size={14} /></button>
              </div>
            </div>
          </div>
        </div>

        <DashboardFooter />
      </main>
    </div>
  );
}