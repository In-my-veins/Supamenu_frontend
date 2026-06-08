import PublicNav from '@/components/layout/PublicNav';
import PublicFooter from '@/components/layout/PublicFooter';
import { CreditCard, Smartphone, Banknote, Shield, Zap, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const cartItems = [
  { name:'Truffle Risotto', desc:'Arborio rice, black truffle, parmesan reggiano', price:32.00, qty:1, image:'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=100&h=80&fit=crop' },
  { name:'Grilled Asparagus', desc:'Charred spears, balsamic glaze, toasted pine nuts', price:18.00, qty:2, image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=100&h=80&fit=crop' },
];

const paymentMethods = [
  { id:'credit_card', label:'Credit Card', icon: CreditCard, sub:'Pay securely with your card' },
  { id:'mobile_money', label:'Mobile Money', icon: Smartphone, sub:'Pay using mobile money wallet' },
  { id:'cash', label:'Cash', icon: Banknote, sub:'Pay at the counter' },
];

export default function CustomerCheckout() {
  const [payment, setPayment] = useState('credit_card');
  const [quantities, setQuantities] = useState({0:1, 1:2});
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((sum, item, i) => sum + item.price * (quantities[i] || item.qty), 0);
  const delivery = 5.50;
  const tax = subtotal * 0.08;
  const total = subtotal + delivery + tax;

  return (
    <div className="min-h-screen flex flex-col" style={{background:'hsl(90,15%,8%)'}}>
      <PublicNav />
      <main className="flex-1 max-w-6xl mx-auto w-full px-8 pt-28 pb-12">
        <h1 className="text-2xl font-heading font-bold mb-1">Checkout</h1>
        <p className="text-muted-foreground text-sm mb-8">Review your selection and finalize your order for a gourmet experience.</p>

        <div className="grid grid-cols-3 gap-8">
          {/* Left: Selection + Delivery */}
          <div className="col-span-2 space-y-6">
            {/* Cart items */}
            <div className="rounded-xl border border-border p-6" style={{background:'hsl(90,12%,11%)'}}>
              <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">🛒 Your Selection</h2>
              <div className="space-y-4">
                {cartItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{item.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{item.desc}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setQuantities(q => ({...q, [i]: Math.max(1, (q[i]||item.qty)-1)}))}>
                        <Minus size={14} className="text-muted-foreground hover:text-foreground" />
                      </button>
                      <span className="text-sm w-6 text-center">{quantities[i] || item.qty}</span>
                      <button onClick={() => setQuantities(q => ({...q, [i]: (q[i]||item.qty)+1}))}>
                        <Plus size={14} className="text-muted-foreground hover:text-foreground" />
                      </button>
                    </div>
                    <div className="text-primary font-bold text-sm w-16 text-right">
                      ${(item.price * (quantities[i] || item.qty)).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery details */}
            <div className="rounded-xl border border-border p-6" style={{background:'hsl(90,12%,11%)'}}>
              <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">📍 Delivery Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Full Name</label>
                  <input placeholder="Jonathan Doe" className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Phone Number</label>
                  <input placeholder="+1 (555) 000-0000" className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-xs text-muted-foreground mb-1.5 block">Delivery Address</label>
                <input placeholder="123 Gourmet Ave, Penthouse Suite, Culinary District" className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
              </div>
            </div>

            {/* Payment method */}
            <div className="rounded-xl border border-border p-6" style={{background:'hsl(90,12%,11%)'}}>
              <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">💳 Payment Method</h2>
              <div className="flex gap-3">
                {paymentMethods.map(pm => {
                  const Icon = pm.icon;
                  return (
                    <button
                      key={pm.id}
                      onClick={() => setPayment(pm.id)}
                      className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${payment === pm.id ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/40 hover:bg-accent'}`}
                    >
                      <Icon size={20} className={payment === pm.id ? 'text-primary' : 'text-muted-foreground'} />
                      <span className={`text-xs font-medium ${payment === pm.id ? 'text-primary' : 'text-muted-foreground'}`}>{pm.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Order summary */}
          <div className="space-y-4">
            <div className="rounded-xl border border-border p-6 sticky top-24" style={{background:'hsl(90,12%,11%)'}}>
              <h2 className="text-sm font-semibold mb-5">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Delivery Fee</span><span>${delivery.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Taxes (8%)</span><span>${tax.toFixed(2)}</span></div>
                <div className="border-t border-border pt-3 flex justify-between font-bold"><span>Total</span><span className="text-primary">${total.toFixed(2)}</span></div>
              </div>

              <button onClick={() => navigate('/customer/tracking')} className="w-full btn-gold py-3 rounded-xl font-semibold mt-6 flex items-center justify-center gap-2">
                Enter your details <span>→</span>
              </button>

              <div className="mt-5 space-y-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Shield size={12} className="text-green-400" />
                  Secure 256-bit SSL encrypted payment
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Zap size={12} className="text-primary" />
                  Guaranteed freshness from Flavoro kitchens
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}