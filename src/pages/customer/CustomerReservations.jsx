import CustomerSidebar from '@/components/layout/CustomerSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Calendar, Clock, Users, Info } from 'lucide-react';
import { useState } from 'react';

const tables = [
  { num:1, cap:2, status:'available' },
  { num:2, cap:2, status:'available' },
  { num:3, cap:4, status:'reserved' },
  { num:4, cap:2, status:'available' },
  { num:5, cap:2, status:'available' },
  { num:'CHEF\'S ISLAND', cap:null, status:'label' },
  { num:7, cap:4, status:'selected' },
  { num:8, cap:2, status:'available' },
  { num:9, cap:2, status:'available' },
  { num:10, cap:6, status:'available' },
  { num:11, cap:2, status:'available' },
];

const tableStatusColors = {
  available: 'border-green-500/60 bg-green-500/10 text-green-400 hover:bg-green-500/20',
  reserved: 'border-red-400/60 bg-red-500/10 text-red-400',
  selected: 'border-yellow-500/60 bg-yellow-500/15 text-yellow-400',
  label: 'border-transparent bg-muted text-muted-foreground cursor-default',
};

export default function CustomerReservations() {
  const [selectedTable, setSelectedTable] = useState(7);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('18:00');
  const [people, setPeople] = useState('2');

  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <CustomerSidebar />
      <main className="flex-1 ml-[180px] flex flex-col">
        <div className="flex-1 p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-heading font-bold">Book a Table</h1>
            <p className="text-muted-foreground text-sm mt-1">Secure your experience at the city's finest culinary destination.</p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Left: Form */}
            <div className="space-y-4">
              <div className="rounded-xl border border-border p-6" style={{background:'hsl(90,12%,11%)'}}>
                <h2 className="text-base font-semibold text-primary mb-5">Select Date & Time</h2>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Date</label>
                    <div className="relative">
                      <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="date"
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        className="w-full bg-muted border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Time</label>
                    <div className="relative">
                      <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <select
                        value={time}
                        onChange={e => setTime(e.target.value)}
                        className="w-full bg-muted border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary appearance-none"
                      >
                        {['17:00','18:00','19:00','20:00','21:00','22:00'].map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Number of People</label>
                    <div className="relative">
                      <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <select
                        value={people}
                        onChange={e => setPeople(e.target.value)}
                        className="w-full bg-muted border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary appearance-none"
                      >
                        {['1 Person','2 People','3 People','4 People','5 People','6+ People'].map(p => (
                          <option key={p} value={p.split(' ')[0]}>{p}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button className="w-full btn-gold py-3 rounded-xl font-semibold text-sm">
                    Reserve Now
                  </button>
                  <p className="text-center text-xs text-muted-foreground">Instant confirmation upon selection</p>
                </div>
              </div>

              {/* Ambiance note */}
              <div className="rounded-xl border border-border overflow-hidden relative" style={{background:'hsl(90,12%,11%)'}}>
                <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=150&fit=crop" alt="" className="w-full h-24 object-cover opacity-40" />
                <div className="p-4">
                  <div className="font-semibold text-sm mb-1">Ambiance Note 🎷</div>
                  <p className="text-xs text-muted-foreground leading-relaxed">Our evening service features live jazz and dimmed lighting for a truly immersive sensory experience.</p>
                </div>
              </div>
            </div>

            {/* Right: Table map */}
            <div className="rounded-xl border border-border p-6" style={{background:'hsl(90,12%,11%)'}}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-base font-semibold">Select Your Table</h2>
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm border border-green-500 bg-green-500/10" /> Available</div>
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm border border-red-400 bg-red-500/10" /> Reserved</div>
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm border border-yellow-500 bg-yellow-500/15" /> Selected</div>
                </div>
              </div>

              {/* Table grid */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                {tables.map((table, i) => {
                  if (table.status === 'label') {
                    return (
                      <div key={i} className="col-span-2 flex items-center justify-center py-4 rounded-xl bg-muted/50 text-muted-foreground text-xs font-semibold">
                        {table.num}
                      </div>
                    );
                  }
                  const isSelected = selectedTable === table.num;
                  const status = isSelected ? 'selected' : table.status;
                  return (
                    <button
                      key={i}
                      onClick={() => table.status !== 'reserved' && setSelectedTable(table.num)}
                      className={`flex flex-col items-center justify-center py-3 rounded-xl border-2 transition-all text-sm font-bold ${tableStatusColors[status]} ${table.status === 'reserved' ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <span>{table.num}</span>
                      <span className="text-xs font-normal opacity-70">{table.cap}p</span>
                    </button>
                  );
                })}
              </div>

              {/* Info bar */}
              {selectedTable && (
                <div className="flex items-center justify-between mt-4 p-3 rounded-lg bg-muted/50 border border-border">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Info size={13} />
                    You've selected a window-side table with a city view.
                  </div>
                  <div className="text-xs font-semibold text-primary">
                    Selected: Table #{selectedTable} (4p)
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <DashboardFooter />
      </main>
    </div>
  );
}