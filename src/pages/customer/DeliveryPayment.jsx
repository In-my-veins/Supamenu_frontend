import PublicNav from '@/components/layout/PublicNav';
import PublicFooter from '@/components/layout/PublicFooter';
import { CreditCard, Smartphone, Banknote } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const paymentMethods = [
  { id:'cash', label:'Cashon Delivery', sub:'Pay when you receive your order', icon: Banknote },
  { id:'credit_card', label:'Credit Card', sub:'Pay securely with your card', icon: CreditCard },
  { id:'mobile_money', label:'Mobile Money', sub:'Pay using mobile money wallet', icon: Smartphone },
];

export default function DeliveryPayment() {
  const [payment, setPayment] = useState('cash');
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col" style={{background:'hsl(90,15%,8%)'}}>
      <PublicNav />
      <main className="flex-1 max-w-5xl mx-auto w-full px-8 pt-28 pb-12">
        <h1 className="text-2xl font-heading font-bold mb-1">Checkout</h1>
        <p className="text-muted-foreground text-sm mb-8">Review your delivery details and choose a payment method.</p>

        <div className="grid grid-cols-2 gap-8">
          {/* Delivery details */}
          <div className="rounded-xl border border-border p-6" style={{background:'hsl(90,12%,11%)'}}>
            <h2 className="text-sm font-semibold mb-5 flex items-center gap-2">🚚 Delivery Details</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Full Name</label>
                <input defaultValue="John Doe" className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Phone Number</label>
                <input defaultValue="+1 23 455 7890" className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary" />
              </div>
            </div>
            <div className="mb-4">
              <label className="text-xs text-muted-foreground mb-1.5 block">Delivery Address</label>
              <input defaultValue="123 Main Street, City, Country" className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">Delivery Instructions (Optional)</label>
              <textarea defaultValue="Leave it at the door." rows={3} className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary resize-none" />
            </div>

            <div className="mt-6 pt-4 border-t border-border">
              <div className="text-xs text-muted-foreground uppercase mb-3">ORDER PREVIEW</div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">Truffle Risotto x1</span><span>$29.50</span></div>
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">Grilled Asparagus x1</span><span>$12.00</span></div>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="space-y-4">
            <div className="rounded-xl border border-border p-6" style={{background:'hsl(90,12%,11%)'}}>
              <h2 className="text-sm font-semibold mb-5 flex items-center gap-2">💳 Payment Method</h2>
              <div className="space-y-3">
                {paymentMethods.map(pm => {
                  const Icon = pm.icon;
                  return (
                    <button
                      key={pm.id}
                      onClick={() => setPayment(pm.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${payment === pm.id ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/30'}`}
                    >
                      <Icon size={18} className={payment === pm.id ? 'text-primary' : 'text-muted-foreground'} />
                      <div className="text-left">
                        <div className={`text-sm font-medium ${payment === pm.id ? 'text-foreground' : 'text-muted-foreground'}`}>{pm.label}</div>
                        <div className="text-xs text-muted-foreground">{pm.sub}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
              <div className="flex justify-between text-sm mb-3">
                <span className="text-muted-foreground">Total Amount</span>
              </div>
              <div className="text-3xl font-bold text-foreground mb-5">$40.50</div>
              <button onClick={() => navigate('/customer/tracking')} className="w-full btn-gold py-3 rounded-xl font-semibold">
                Confirm order
              </button>
              <button onClick={() => navigate('/customer/tracking')} className="w-full mt-3 text-sm text-muted-foreground hover:text-foreground underline text-center block">
                View order status
              </button>
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}