import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

// Pages to be created
import Login from './pages/Login';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Payment from './pages/Payment';
import OrderConfirmation from './pages/OrderConfirmation';
import AdminDashboard from './pages/AdminDashboard';
import TrackOrder from './pages/TrackOrder';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/menu" replace />; // Fallback if regular user tries to access admin
  }

  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* Student & Staff Routes */}
        <Route path="/menu" element={
          <ProtectedRoute allowedRoles={['Student', 'Staff', 'Admin']}>
            <Menu />
          </ProtectedRoute>
        } />
        <Route path="/cart" element={
          <ProtectedRoute allowedRoles={['Student', 'Staff', 'Admin']}>
            <Cart />
          </ProtectedRoute>
        } />
        <Route path="/payment" element={
          <ProtectedRoute allowedRoles={['Student', 'Staff', 'Admin']}>
            <Payment />
          </ProtectedRoute>
        } />
        <Route path="/confirmation" element={
          <ProtectedRoute allowedRoles={['Student', 'Staff', 'Admin']}>
            <OrderConfirmation />
          </ProtectedRoute>
        } />
        <Route path="/track/:orderId" element={
          <ProtectedRoute allowedRoles={['Student', 'Staff', 'Admin']}>
            <TrackOrder />
          </ProtectedRoute>
        } />

        {/* Admin Route */}
        <Route path="/admin/*" element={
          <ProtectedRoute allowedRoles={['Admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
