import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';

// Public pages
import Home from '@/pages/public/Home';
import Restaurants from '@/pages/public/Restaurants';

// Auth pages
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';

// Customer pages
import CustomerDashboard from '@/pages/customer/CustomerDashboard';
import CustomerMenu from '@/pages/customer/CustomerMenu';
import CustomerOrders from '@/pages/customer/CustomerOrders';
import CustomerCheckout from '@/pages/customer/CustomerCheckout';
import CustomerReservations from '@/pages/customer/CustomerReservations';
import OrderTracking from '@/pages/customer/OrderTracking';
import DeliveryPayment from '@/pages/customer/DeliveryPayment';

// Admin pages
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminTables from '@/pages/admin/AdminTables';
import AdminMenu from '@/pages/admin/AdminMenu';
import AdminOrders from '@/pages/admin/AdminOrders';
import AdminCustomers from '@/pages/admin/AdminCustomers';
import AdminReservations from '@/pages/admin/AdminReservations';
import AdminAnalytics from '@/pages/admin/AdminAnalytics';

// Worker pages
import WorkerDashboard from '@/pages/worker/WorkerDashboard';
import WorkerOrders from '@/pages/worker/WorkerOrders';
import WorkerReservations from '@/pages/worker/WorkerReservations';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center" style={{background:'hsl(90,15%,8%)'}}>
        <div className="flex flex-col items-center gap-4">
          <div className="text-primary font-heading text-2xl font-bold">Flavoro</div>
          <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/restaurants" element={<Restaurants />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Customer */}
      <Route path="/customer/dashboard" element={<CustomerDashboard />} />
      <Route path="/customer/menu" element={<CustomerMenu />} />
      <Route path="/customer/orders" element={<CustomerOrders />} />
      <Route path="/customer/checkout" element={<CustomerCheckout />} />
      <Route path="/customer/reservations" element={<CustomerReservations />} />
      <Route path="/customer/tracking" element={<OrderTracking />} />
      <Route path="/customer/delivery" element={<DeliveryPayment />} />

      {/* Admin */}
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/tables" element={<AdminTables />} />
      <Route path="/admin/menu" element={<AdminMenu />} />
      <Route path="/admin/orders" element={<AdminOrders />} />
      <Route path="/admin/customers" element={<AdminCustomers />} />
      <Route path="/admin/reservations" element={<AdminReservations />} />
      <Route path="/admin/analytics" element={<AdminAnalytics />} />

      {/* Worker */}
      <Route path="/worker/dashboard" element={<WorkerDashboard />} />
      <Route path="/worker/orders" element={<WorkerOrders />} />
      <Route path="/worker/reservations" element={<WorkerReservations />} />

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App