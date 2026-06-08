import WorkerSidebar from '@/components/layout/WorkerSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Search, Bell, Calendar, Users, Clock } from 'lucide-react';

const reservations = [
  { id:1, name:'Sarah Williams', party:2, time:'19:30', table:4, status:'confirmed', phone:'+1 555-1234' },
  { id:2, name:'Marcus Johnson', party:4, time:'20:00', table:7, status:'pending', phone:'+1 555-5678' },
  { id:3, name:'Elena Rodriguez', party:6, time:'20:30', table:3, status:'confirmed', phone:'+1 555-9101' },
  { id:4, name:'Thomas Chen (VIP)', party:2, time:'21:00', table:1, status:'confirmed', phone:'+1 555-1122' },
  { id:5, name:'David Miller', party:4, time:'21:30', table:9, status:'cancelled', phone:'+1 555-3344' },
];

const statusColor = { confirmed:'status-delivered', pending:'status-preparing', cancelled:'status-cancelled' };

export default function WorkerReservations() {
  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <WorkerSidebar />
      <main className="flex-1 ml-[180px] flex flex-col">
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <h1 className="text-xl font-heading font-bold">Reservations</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search reservations..." className="bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary w-52" />
            </div>
            <button className="relative p-2 text-muted-foreground hover:text-foreground">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
          </div>
        </div>

        <div className="flex-1 p-8 space-y-5">
          {/* Summary cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-border p-4 flex items-center gap-3" style={{background:'hsl(90,12%,11%)'}}>
              <Calendar size={20} className="text-primary" />
              <div>
                <div className="text-2xl font-bold">5</div>
                <div className="text-xs text-muted-foreground">Tonight's Reservations</div>
              </div>
            </div>
            <div className="rounded-xl border border-border p-4 flex items-center gap-3" style={{background:'hsl(90,12%,11%)'}}>
              <Users size={20} className="text-primary" />
              <div>
                <div className="text-2xl font-bold">18</div>
                <div className="text-xs text-muted-foreground">Total Guests</div>
              </div>
            </div>
            <div className="rounded-xl border border-border p-4 flex items-center gap-3" style={{background:'hsl(90,12%,11%)'}}>
              <Clock size={20} className="text-primary" />
              <div>
                <div className="text-2xl font-bold">1</div>
                <div className="text-xs text-muted-foreground">Pending Approval</div>
              </div>
            </div>
          </div>

          {/* Reservations list */}
          <div className="rounded-xl border border-border overflow-hidden" style={{background:'hsl(90,12%,11%)'}}>
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="text-left p-4 font-medium">GUEST NAME</th>
                  <th className="text-left p-4 font-medium">PARTY SIZE</th>
                  <th className="text-left p-4 font-medium">TIME</th>
                  <th className="text-left p-4 font-medium">TABLE</th>
                  <th className="text-left p-4 font-medium">PHONE</th>
                  <th className="text-left p-4 font-medium">STATUS</th>
                  <th className="text-left p-4 font-medium">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {reservations.map(r => (
                  <tr key={r.id} className="text-sm hover:bg-accent/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs text-primary font-bold">
                          {r.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
                        </div>
                        <span className="font-medium">{r.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">{r.party} pax</td>
                    <td className="p-4 font-medium">{r.time}</td>
                    <td className="p-4 text-muted-foreground">Table {r.table}</td>
                    <td className="p-4 text-xs text-muted-foreground">{r.phone}</td>
                    <td className="p-4">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${statusColor[r.status]}`}>{r.status}</span>
                    </td>
                    <td className="p-4">
                      {r.status === 'pending' && (
                        <div className="flex gap-2">
                          <button className="text-xs bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700">Confirm</button>
                          <button className="text-xs border border-red-500/40 text-red-400 px-3 py-1 rounded-lg hover:bg-red-500/10">Cancel</button>
                        </div>
                      )}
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