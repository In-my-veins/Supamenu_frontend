import AdminSidebar from '@/components/layout/AdminSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Search, Bell, Filter, Download, Pencil, Trash2, ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react';

const statsCards = [
  { label:'Total Registered', value:'1,284', sub:'+12% this month', icon:'👤' },
  { label:'Active Loyalty Members', value:'842', sub:'65.0% of total base', icon:'⭐' },
  { label:'Average Orders / Customer', value:'14.2', sub:'Rising trend', icon:'📦' },
];

const loyaltyColors = {
  'Gold Member': 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  'Silver Member': 'bg-gray-400/20 text-gray-300 border border-gray-400/30',
  'Bronze Member': 'bg-amber-700/20 text-amber-600 border border-amber-700/30',
  'Platinum': 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
};

const customers = [
  { name:'Julianne Deville', id:'Customer ID: #F-9281', email:'j.deville@example.com', phone:'+1 (555) 72-3456', orders:42, loyalty:'Gold Member', lastActive:'Oct 24, 2023' },
  { name:'Marcus Kensington', id:'Customer ID: #F-102', email:'m.ken@luxury.co', phone:'+44 20 7946 0988', orders:18, loyalty:'Silver Member', lastActive:'Yesterday' },
  { name:'Aria Lombardi', id:'Customer ID: #F-4410', email:'aria@lombardi.it', phone:'+39 20 134007', orders:5, loyalty:'Bronze Member', lastActive:'Oct 12, 2023' },
  { name:'Thomas Chen', id:'Customer ID: #F-0001', email:'t.chen@tech.io', phone:'+86 3123 1001', orders:112, loyalty:'Platinum', lastActive:'2 hours ago' },
];

export default function AdminCustomers() {
  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <AdminSidebar />
      <main className="flex-1 ml-[200px] flex flex-col">
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <h1 className="text-xl font-heading font-bold">Customers</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search directory..." className="bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary w-52" />
            </div>
            <button className="relative p-2 text-muted-foreground hover:text-foreground">
              <Bell size={18} />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-bold">A</div>
          </div>
        </div>

        <div className="flex-1 p-8 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {statsCards.map(s => (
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

          {/* Directory */}
          <div className="rounded-xl border border-border overflow-hidden" style={{background:'hsl(90,12%,11%)'}}>
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div>
                <h2 className="text-sm font-semibold">Customer Directory</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Manage and view your premium clientele data.</p>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 border border-border text-xs text-muted-foreground px-3 py-1.5 rounded-lg hover:text-foreground"><Filter size={12} /> Filter</button>
                <button className="flex items-center gap-2 border border-border text-xs text-muted-foreground px-3 py-1.5 rounded-lg hover:text-foreground"><Download size={12} /> Export</button>
              </div>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="text-left p-4 font-medium">CUSTOMER</th>
                  <th className="text-left p-4 font-medium">CONTACT INFO</th>
                  <th className="text-left p-4 font-medium">TOTAL ORDERS</th>
                  <th className="text-left p-4 font-medium">LOYALTY STATUS</th>
                  <th className="text-left p-4 font-medium">LAST ACTIVE</th>
                  <th className="text-left p-4 font-medium">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {customers.map(c => (
                  <tr key={c.name} className="text-sm hover:bg-accent/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-xs text-primary font-bold">
                          {c.name.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-medium text-sm">{c.name}</div>
                          <div className="text-xs text-muted-foreground">{c.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-xs text-muted-foreground">{c.email}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{c.phone}</div>
                    </td>
                    <td className="p-4 font-semibold">{c.orders}</td>
                    <td className="p-4">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${loyaltyColors[c.loyalty]}`}>{c.loyalty}</span>
                    </td>
                    <td className="p-4 text-xs text-muted-foreground">{c.lastActive}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-accent rounded"><Pencil size={13} /></button>
                        <button className="p-1.5 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded"><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex items-center justify-between px-4 py-3 border-t border-border">
              <span className="text-xs text-muted-foreground">Showing 1 to 4 of 1,284 entries</span>
              <div className="flex items-center gap-2">
                <button className="p-1.5 border border-border rounded text-muted-foreground hover:text-foreground"><ChevronLeft size={14} /></button>
                {[1,2,3].map(n=>(
                  <button key={n} className={`w-7 h-7 rounded text-xs ${n===1?'bg-primary text-primary-foreground':'border border-border text-muted-foreground hover:text-foreground'}`}>{n}</button>
                ))}
                <span className="text-muted-foreground">›</span>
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