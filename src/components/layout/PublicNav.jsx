import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

export default function PublicNav() {
  const location = useLocation();
  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Restaurants', path: '/restaurants' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4" style={{background: 'rgba(20,26,16,0.95)', backdropFilter: 'blur(12px)'}}>
      <Link to="/" className="text-primary font-heading text-xl font-bold">Flavoro</Link>
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className={`text-sm transition-colors ${location.pathname === link.path ? 'text-primary border-b-2 border-primary pb-0.5' : 'text-foreground/70 hover:text-foreground'}`}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2 text-foreground/70 hover:text-foreground">
          <ShoppingCart size={18} />
        </button>
        <Link to="/login" className="btn-gold text-sm px-5 py-2 rounded-lg">Login</Link>
      </div>
    </nav>
  );
}