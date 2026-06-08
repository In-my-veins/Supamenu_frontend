import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Register() {
  const [role, setRole] = useState('customer');

  return (
    <div className="min-h-screen flex" style={{background:'hsl(90,15%,8%)'}}>
      {/* Left side */}
      <div className="hidden lg:flex lg:w-5/12 relative flex-col justify-end p-10">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&h=900&fit=crop"
          alt="restaurant"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{background:'linear-gradient(to right, rgba(15,20,12,0.2), rgba(15,20,12,0.75))'}} />
        <div className="relative z-10">
          <div className="text-primary font-heading text-2xl font-bold mb-2">Flavoro</div>
          <p className="text-white/80 text-sm">Create Account</p>
          <p className="text-white/60 text-xs mt-1 max-w-xs">Sign up to get started with Flavoro and discover the best restaurants and delicious food.</p>
          <p className="text-white/40 text-xs mt-3">EST. 2024 — THE CONNOISSEUR'S CHOICE</p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex-1 flex items-center justify-center px-8 py-12">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-border p-8" style={{background:'hsl(90,12%,11%)'}}>
            <h2 className="text-2xl font-heading font-bold text-foreground mb-1">Sign Up</h2>
            <p className="text-muted-foreground text-xs mb-6">Join our exclusive culinary community today.</p>

            {/* Role tabs */}
            <div className="mb-6">
              <label className="text-xs text-muted-foreground mb-2 block">SIGN UP AS</label>
              <div className="flex gap-2">
                {[{id:'customer', label:'Customer', icon:'👤'}, {id:'worker', label:'Worker', icon:'🍽️'}].map(r => (
                  <button
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${role === r.id ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground hover:text-foreground hover:bg-accent'}`}
                  >
                    {r.icon} {r.label}
                  </button>
                ))}
              </div>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Email</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Password</label>
                  <input
                    type="password"
                    placeholder="Create a password"
                    className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Confirm Password</label>
                  <input
                    type="password"
                    placeholder="Confirm your password"
                    className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <button type="submit" className="w-full btn-gold py-3 rounded-lg text-sm font-semibold mt-2">
                Sign Up
              </button>
            </form>

            <p className="text-center text-xs text-muted-foreground mt-5">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:underline">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}