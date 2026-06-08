import AdminSidebar from '@/components/layout/AdminSidebar';
import DashboardFooter from '@/components/layout/DashboardFooter';
import { Download, TrendingUp, TrendingDown, Star } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line } from 'recharts';

const topStats = [
  { label:'TOTAL REVENUE', value:'$124,592.00', sub:'+12.3% from last period', trend:'up' },
  { label:'AVG. ORDER VALUE', value:'$84.20', sub:'+3.5% from last period', trend:'up' },
  { label:'RESERVATIONS', value:'1,248', sub:'-2.1% from last period', trend:'down' },
  { label:'NEW CUSTOMERS', value:'432', sub:'+38.4% from last period', trend:'up' },
];

const revenueData = [
  { day:'Mon', revenue:5000, expenses:3000 },
  { day:'Tue', revenue:3500, expenses:2500 },
  { day:'Wed', revenue:6000, expenses:3500 },
  { day:'Thu', revenue:8000, expenses:4000 },
  { day:'Fri', revenue:7500, expenses:3800 },
  { day:'Sat', revenue:6000, expenses:3200 },
  { day:'Sun', revenue:4500, expenses:2800 },
];

const peakTimes = [
  { time:'18:00 - 20:00', pct:92 },
  { time:'20:00 - 22:00', pct:78 },
  { time:'12:00 - 14:00', pct:45 },
  { time:'14:00 - 16:00', pct:22 },
];

const popularDishes = [
  { name:'Truffle Wagyu Burger', orders:'462 orders this week', price:'$32', trend:'Trending Up', image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=60&h=60&fit=crop' },
  { name:'Mediterranean Bowl', orders:'356 orders this week', price:'$24', trend:'Stable', image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=60&h=60&fit=crop' },
  { name:'Classic Carbonara', orders:'312 orders this week', price:'$28', trend:'Slight Dip', image:'https://images.unsplash.com/photo-1527324688151-0e627063f2b1?w=60&h=60&fit=crop' },
];

const trendColors = { 'Trending Up':'text-green-400', 'Stable':'text-blue-400', 'Slight Dip':'text-red-400' };

export default function AdminAnalytics() {
  return (
    <div className="flex min-h-screen" style={{background:'hsl(90,15%,8%)'}}>
      <AdminSidebar />
      <main className="flex-1 ml-[200px] flex flex-col">
        <div className="flex items-center justify-between px-8 py-5 border-b border-border">
          <h1 className="text-xl font-heading font-bold">Analytics Overview</h1>
          <div className="flex items-center gap-3">
            <select className="bg-muted border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
            <button className="flex items-center gap-2 btn-gold text-sm px-4 py-2 rounded-lg">
              <Download size={14} /> Download PDF
            </button>
          </div>
        </div>

        <div className="flex-1 p-8 space-y-6">
          {/* Top stats */}
          <div className="grid grid-cols-4 gap-4">
            {topStats.map(s => (
              <div key={s.label} className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
                <div className="text-xs text-muted-foreground font-medium tracking-wider mb-2">{s.label}</div>
                <div className="text-2xl font-bold text-foreground mb-1">{s.value}</div>
                <div className={`text-xs flex items-center gap-1 ${s.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {s.trend === 'up' ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {s.sub}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Revenue chart */}
            <div className="col-span-2 rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
              <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-primary" /> Revenue</div>
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-muted-foreground" /> Expenses</div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={revenueData} barSize={20} barGap={4}>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'hsl(60,5%,55%)', fontSize:11}} />
                  <YAxis hide />
                  <Tooltip contentStyle={{background:'hsl(90,12%,11%)', border:'1px solid hsl(90,8%,18%)', borderRadius:'8px', color:'white', fontSize:'12px'}} cursor={{fill:'rgba(255,255,255,0.04)'}} />
                  <Bar dataKey="revenue" fill="hsl(38,50%,40%)" radius={[3,3,0,0]} />
                  <Bar dataKey="expenses" fill="hsl(90,8%,30%)" radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Peak times */}
            <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
              <h3 className="text-sm font-semibold mb-4">Peak Times</h3>
              <div className="space-y-3">
                {peakTimes.map(pt => (
                  <div key={pt.time}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-muted-foreground">{pt.time}</span>
                      <span className="text-foreground font-medium">{pt.pct}% Capacity</span>
                    </div>
                    <div className="h-2 bg-border rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all ${pt.pct > 80 ? 'bg-primary' : pt.pct > 50 ? 'bg-primary/60' : pt.pct > 30 ? 'bg-primary/40' : 'bg-primary/20'}`} style={{width:`${pt.pct}%`}} />
                    </div>
                  </div>
                ))}
                <div className="mt-3 p-3 rounded-lg bg-primary/10 border border-primary/20 text-xs text-primary">
                  Insight: Consider Happy Hour promos between 16:00 - 18:00
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Most popular dishes */}
            <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold">Most Popular Dishes</h3>
                <button className="text-primary text-xs hover:underline">View Menu Stats</button>
              </div>
              <div className="space-y-3">
                {popularDishes.map(d => (
                  <div key={d.name} className="flex items-center gap-3">
                    <img src={d.image} alt={d.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">{d.name}</div>
                      <div className="text-xs text-muted-foreground">{d.orders}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-primary font-bold text-sm">{d.price}</div>
                      <div className={`text-xs ${trendColors[d.trend]}`}>{d.trend}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer growth */}
            <div className="rounded-xl border border-border p-5" style={{background:'hsl(90,12%,11%)'}}>
              <h3 className="text-sm font-semibold mb-4">Customer Growth</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-5xl font-bold text-foreground">85%</div>
                  <div className="text-xs text-muted-foreground mt-1">Retention Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-foreground">1.4k</div>
                  <div className="text-xs text-muted-foreground mt-1">Active Members</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-muted/30 text-xs">
                  <span className="text-muted-foreground flex items-center gap-1.5"><Star size={11} className="text-primary" /> Loyalty Points Redemptions</span>
                  <span className="font-medium">124 this week</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-muted/30 text-xs">
                  <span className="text-muted-foreground flex items-center gap-1.5">⭐ Positive Reviews</span>
                  <span className="font-medium">98% Average</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-8 mb-4">
          <button className="w-full btn-gold py-3 rounded-xl font-semibold">+ BOOK TABLE</button>
        </div>
        <DashboardFooter />
      </main>
    </div>
  );
}