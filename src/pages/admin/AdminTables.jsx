import AdminSidebar from '@/components/layout/AdminSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Plus, Search, Bell, MoreVertical } from 'lucide-react';
import { useState } from 'react';

const tables = [
  { id:1, num:'T-01', capacity:2, location:'Window', status:'available', customer:'' },
  { id:2, num:'T-02', capacity:4, location:'Center', status:'occupied', customer:'Jane Smith' },
  { id:3, num:'T-03', capacity:2, location:'Bar', status:'reserved', customer:'Marcus K.' },
  { id:4, num:'T-04', capacity:6, location:'Patio', status:'available', customer:'' },
  { id:5, num:'T-05', capacity:2, location:'Window', status:'occupied', customer:'Robert Brown' },
  { id:6, num:'T-06', capacity:4, location:'Center', status:'available', customer:'' },
  { id:7, num:'T-07', capacity:2, location:'Corner', status:'reserved', customer:'Emily Davis' },
  { id:8, num:'T-08', capacity:8, location:'Private', status:'available', customer:'' },
];

const statusColor = {
  available: 'bg-green-500/15 border-green-500/40 text-green-400',
  occupied: 'bg-primary/15 border-primary/40 text-primary',
  reserved: 'bg-red-500/15 border-red-500/40 text-red-400',
};

const statusBadge = {
  available: 'status-delivered',
  occupied: 'status-preparing',
  reserved: 'status-transit',
};

export default function AdminTables() {
  const [view, setView] = useState('grid');

  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <AdminSidebar />
      <main className="flex-1 ml-[200px] flex flex-col">
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <h1 className="text-xl font-heading font-bold">Tables</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search tables..." className="bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary w-48" />
            </div>
            <button className="relative p-2 text-muted-foreground"><Bell size={18} /></button>
            <button className="btn-gold flex items-center gap-2 text-sm px-4 py-2 rounded-lg"><Plus size={14} /> Add Table</button>
          </div>
        </div>

        <div className="flex-1 p-8">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="rounded-xl border border-border p-4" style={{background:'hsl(90,12%,11%)'}}>
              <div className="text-xs text-muted-foreground mb-1">Available</div>
              <div className="text-2xl font-bold text-green-400">{tables.filter(t=>t.status==='available').length}</div>
            </div>
            <div className="rounded-xl border border-border p-4" style={{background:'hsl(90,12%,11%)'}}>
              <div className="text-xs text-muted-foreground mb-1">Occupied</div>
              <div className="text-2xl font-bold text-primary">{tables.filter(t=>t.status==='occupied').length}</div>
            </div>
            <div className="rounded-xl border border-border p-4" style={{background:'hsl(90,12%,11%)'}}>
              <div className="text-xs text-muted-foreground mb-1">Reserved</div>
              <div className="text-2xl font-bold text-red-400">{tables.filter(t=>t.status==='reserved').length}</div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-5 mb-5 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded border border-green-500 bg-green-500/15" /> Available</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded border border-primary bg-primary/15" /> Occupied</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded border border-red-500 bg-red-500/15" /> Reserved</div>
          </div>

          {/* Table grid */}
          <div className="grid grid-cols-4 gap-4">
            {tables.map(t => (
              <div key={t.id} className={`rounded-xl border-2 p-5 transition-all hover:shadow-lg cursor-pointer ${statusColor[t.status]}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="font-bold text-lg">{t.num}</div>
                  <button className="p-1 text-current opacity-60 hover:opacity-100"><MoreVertical size={14} /></button>
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs opacity-80">Capacity: {t.capacity} persons</div>
                  <div className="text-xs opacity-80">Location: {t.location}</div>
                  {t.customer && <div className="text-xs opacity-80">Guest: {t.customer}</div>}
                </div>
                <div className="mt-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${statusBadge[t.status]}`}>
                    {t.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <DashboardFooter />
      </main>
    </div>
  );
}