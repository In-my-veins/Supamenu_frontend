import PublicNav from '@/components/layout/PublicNav';
import PublicFooter from '@/components/layout/PublicFooter';
import { Clock, MessageSquare, CheckCircle, Package, Truck, Star } from 'lucide-react';

const steps = [
  { label: 'Order Placed', icon: CheckCircle, done: true },
  { label: 'Preparing', icon: Package, done: true },
  { label: 'On the Way', icon: Truck, done: true },
  { label: 'Delivered', icon: CheckCircle, done: false },
];

const orderItems = [
  { name:'Truffle Risotto', price:34.00, qty:1, image:'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=100&h=80&fit=crop' },
  { name:'Grilled Asparagus', price:18.00, qty:2, image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=100&h=80&fit=crop' },
];

export default function OrderTracking() {
  const subtotal = orderItems.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = 5.50;

  return (
    <div className="min-h-screen flex flex-col" style={{background:'hsl(90,15%,8%)'}}>
      <PublicNav />
      <main className="flex-1 max-w-6xl mx-auto w-full px-8 pt-28 pb-12">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-heading font-bold">Order #FLV-88291</h1>
              <span className="status-transit text-xs px-3 py-1 rounded-full uppercase font-medium">IN TRANSIT</span>
            </div>
            <p className="text-muted-foreground text-sm">Your gourmet selection is on its way to your table.</p>
          </div>
          <div className="text-right rounded-xl border border-border p-4" style={{background:'hsl(90,12%,11%)'}}>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">ESTIMATED ARRIVAL</div>
            <div className="text-3xl font-bold text-primary flex items-center gap-1">
              <Clock size={22} className="text-primary" />
              12 mins
            </div>
          </div>
        </div>

        {/* Tracking steps */}
        <div className="rounded-xl border border-border p-6 mb-6" style={{background:'hsl(90,12%,11%)'}}>
          <div className="flex items-center justify-between">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="flex-1 flex flex-col items-center relative">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${step.done ? 'bg-primary text-primary-foreground' : 'bg-muted border border-border text-muted-foreground'}`}>
                    <Icon size={18} />
                  </div>
                  <div className={`text-xs text-center ${step.done ? 'text-primary font-medium' : 'text-muted-foreground'}`}>{step.label}</div>
                  {i < steps.length - 1 && (
                    <div className={`absolute top-5 left-1/2 w-full h-0.5 ${steps[i+1].done ? 'bg-primary' : 'bg-border'}`} style={{zIndex:-1}} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Map area */}
          <div className="rounded-xl overflow-hidden border border-border" style={{background:'hsl(90,12%,11%)'}}>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=600&h=300&fit=crop"
                alt="map"
                className="w-full h-56 object-cover opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-primary rounded-full animate-pulse mb-1" />
                  <span className="text-primary text-xs font-medium bg-black/50 px-2 py-0.5 rounded">● LIVE DELIVERY LOCATION</span>
                </div>
              </div>
            </div>
            {/* Driver */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-9 h-9 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center text-xs font-bold text-primary">MG</div>
                  <div className="w-9 h-9 rounded-full bg-accent border-2 border-background" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Marcus G.</div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star size={10} fill="currentColor" className="text-yellow-400" />
                    4.9 (2.4k reviews)
                  </div>
                </div>
              </div>
              <button className="flex items-center gap-2 border border-border text-sm text-muted-foreground px-4 py-2 rounded-lg hover:text-foreground hover:bg-accent transition-all">
                <MessageSquare size={14} /> Contact
              </button>
            </div>
          </div>

          {/* Order summary */}
          <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
            <h2 className="text-sm font-semibold mb-4">Order Summary</h2>
            <div className="space-y-3 mb-5">
              {orderItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{item.name}</div>
                    <div className="text-xs text-muted-foreground">Qty: {item.qty}</div>
                  </div>
                  <div className="text-sm text-primary font-semibold">${(item.price * item.qty).toFixed(2)}</div>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm border-t border-border pt-4">
              <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Delivery Fee</span><span>${delivery.toFixed(2)}</span></div>
              <div className="flex justify-between font-bold pt-2 border-t border-border"><span>Total</span><span className="text-primary">${(subtotal + delivery).toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}