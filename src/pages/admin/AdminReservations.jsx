import AdminSidebar from '@/components/layout/AdminSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Search, Bell, Plus, LayoutGrid } from 'lucide-react';

const statsCards = [
  { label:"Today's Covers", value:'124', sub:'+13% vs yesterday', icon:'🍽️' },
  { label:'Pending Requests', value:'8', sub:'Action required', icon:'⏳' },
  { label:'Available Tables', value:'14', sub:'Evening session', icon:'🪑' },
];

const floorBookings = [
  { table:'Table 01', slots:[{time:'18:00', name:'J. Harrison', pax:'2 Pax', type:'normal'}, {time:'20:00', name:'R. Chan', pax:'4 Pax', type:'normal'}] },
  { table:'Table 02', slots:[{time:'18:00', name:'Blocked', pax:'', type:'blocked'}, {time:'21:00', name:'VIP Guest', pax:'4 Pax / 1 Crown', type:'vip'}] },
  { table:'Table 03', slots:[{time:'18:30', name:'Thompson Dinner', pax:'8 Pax • 4 Items', type:'normal'}] },
  { table:'Table 04', slots:[{time:'21:00', name:'A. Roberts', pax:'4 Pax • 2 Persons', type:'normal'}] },
];

const upcomingToday = [
  { name:'Sarah Williams', tag:'TABLE 12', time:'19:30', pax:'2 Pax', note:'Arrived', status:'arrived' },
  { name:'David Miller (VIP)', tag:'TABLE 07', time:'20:15', pax:'4 Pax', note:'Anniversary information - Window seat requested', status:'vip' },
  { name:'Dona Rodriguez', tag:'TABLE 01', time:'21:00', pax:'6 Pax', note:'', status:'normal' },
];

const layoutTables = [
  {n:'T01', s:'reserved'},{n:'T02', s:'reserved'},{n:'T03', s:'reserved'},{n:'T04', s:'available'},{n:'T05', s:'reserved'},{n:'T06', s:'available'},
  {n:'T07', s:'available'},{n:'T08', s:'available'},{n:'T09', s:'available'},{n:'T10', s:'available'},{n:'T11', s:'available'},{n:'T12', s:'available'},
];

export default function AdminReservations() {
  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <AdminSidebar />
      <main className="flex-1 ml-[200px] flex flex-col">
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <h1 className="text-xl font-heading font-bold">Reservations</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search guests..." className="bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary w-48" />
            </div>
            <button className="relative p-2 text-muted-foreground"><Bell size={18} /></button>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-bold">A</div>
          </div>
        </div>

        <div className="flex-1 p-8 space-y-6">
          {/* Stats */}
          <div className="flex items-center gap-4">
            <div className="flex-1 grid grid-cols-3 gap-4">
              {statsCards.map(s => (
                <div key={s.label} className="rounded-xl border border-border p-4 flex items-center gap-3" style={{background:'hsl(90,12%,11%)'}}>
                  <span className="text-2xl">{s.icon}</span>
                  <div>
                    <div className="text-2xl font-bold">{s.value}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                    <div className="text-xs text-green-400">{s.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button className="btn-gold flex items-center gap-2 text-sm px-4 py-2.5 rounded-lg"><Plus size={14} /> New Reservation</button>
              <button className="border border-border text-sm text-muted-foreground px-4 py-2.5 rounded-lg hover:text-foreground"><LayoutGrid size={14} /></button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Live floor status */}
            <div className="col-span-2 rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold">Live Floor Status</h2>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>Friday, Oct 24 · Dinner Service</span>
                  <button className="bg-primary text-primary-foreground px-3 py-1 rounded text-xs">Floormap</button>
                  <button className="border border-border px-3 py-1 rounded text-xs text-muted-foreground">Table Map</button>
                </div>
              </div>

              {/* Timeline headers */}
              <div className="flex mb-2">
                <div className="w-20 text-xs text-muted-foreground" />
                {['18:00','19:00','20:00','21:00','22:00'].map(t => (
                  <div key={t} className="flex-1 text-xs text-muted-foreground text-center">{t}</div>
                ))}
              </div>

              <div className="space-y-2">
                {floorBookings.map(row => (
                  <div key={row.table} className="flex items-center gap-2">
                    <div className="w-20 text-xs text-muted-foreground flex-shrink-0">{row.table}</div>
                    <div className="flex-1 flex items-center gap-1 h-10">
                      {row.slots.map((slot, i) => (
                        <div
                          key={i}
                          className={`flex-1 h-8 rounded-lg flex flex-col justify-center px-2 text-xs ${
                            slot.type === 'vip' ? 'bg-primary/20 border border-primary/30' :
                            slot.type === 'blocked' ? 'bg-muted border border-border' :
                            'bg-accent border border-border'
                          }`}
                        >
                          <div className="font-medium truncate">{slot.name}</div>
                          {slot.pax && <div className="text-muted-foreground" style={{fontSize:'9px'}}>{slot.pax}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right panel */}
            <div className="space-y-4">
              {/* Upcoming today */}
              <div className="rounded-xl border border-border p-4" style={{background:'hsl(90,12%,11%)'}}>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xs font-semibold">Upcoming Today</h3>
                  <button className="text-primary text-xs hover:underline">View All</button>
                </div>
                <div className="space-y-2">
                  {upcomingToday.map(u => (
                    <div key={u.name} className="p-3 rounded-lg border border-border bg-muted/30">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium">{u.name}</span>
                        <span className="text-xs bg-accent px-2 py-0.5 rounded text-muted-foreground">{u.tag}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">⏰ {u.time} · 👥 {u.pax}</div>
                      {u.note && <div className="text-xs text-muted-foreground mt-1 truncate">{u.note}</div>}
                      {u.status === 'arrived' && <span className="text-xs text-green-400 mt-1 block">Arrived</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick assign */}
              <div className="rounded-xl border border-border p-4" style={{background:'hsl(90,12%,11%)'}}>
                <h3 className="text-xs font-semibold mb-3">Quick Assign</h3>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">TIME SLOT</label>
                    <select className="w-full bg-muted border border-border rounded px-2 py-1.5 text-xs text-foreground focus:outline-none">
                      <option>20:00</option><option>21:00</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">PARTY SIZE</label>
                    <select className="w-full bg-muted border border-border rounded px-2 py-1.5 text-xs text-foreground focus:outline-none">
                      <option>2 Pax</option><option>4 Pax</option>
                    </select>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="text-xs text-muted-foreground mb-1 block">NAME</label>
                  <input placeholder="Guest Name" className="w-full bg-muted border border-border rounded px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                </div>
                <button className="w-full btn-gold text-xs py-2 rounded-lg">Confirm Booking</button>
              </div>
            </div>
          </div>

          {/* Main dining room layout */}
          <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold">Main Dining Room Layout</h2>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-primary/60" /> Reserved</div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-muted border border-border" /> Available</div>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {layoutTables.map(t => (
                <div key={t.n} className={`h-14 rounded-xl flex flex-col items-center justify-center text-xs font-medium cursor-pointer transition-all ${t.s === 'reserved' ? 'bg-primary/60 text-primary-foreground' : 'bg-muted border border-border text-muted-foreground hover:border-primary/40'}`}>
                  <div className="font-semibold">{t.n}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DashboardFooter />
      </main>
    </div>
  );
}