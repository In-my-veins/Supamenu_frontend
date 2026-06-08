import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ClipboardList, Calendar, LogOut, Bell, Search } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/worker/dashboard' },
  { label: 'Orders', icon: ClipboardList, path: '/worker/orders' },
  { label: 'Reservations', icon: Calendar, path: '/worker/reservations' },
];

export default function WorkerSidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[180px] flex flex-col z-40" style={{background:'hsl(90,15%,9%)'}}>
      <div className="px-5 py-5 border-b border-border">
        <div className="text-primary font-heading text-lg font-bold">Flavoro</div>
        <div className="text-muted-foreground text-xs mt-0.5">Premium Dining</div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${active ? 'bg-primary text-primary-foreground font-semibold' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-border">
        <Link to="/login" className="flex items-center gap-2 px-3 py-2 text-muted-foreground hover:text-foreground text-sm">
          <LogOut size={14} />
          Logout
        </Link>
      </div>

      <div className="px-5 py-3 border-t border-border">
        <div className="text-primary font-heading text-sm font-bold">Flavoro</div>
        <div className="text-muted-foreground text-xs">© 2024 Flavoro.</div>
      </div>
    </aside>
  );
}