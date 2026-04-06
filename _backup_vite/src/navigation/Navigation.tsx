import { Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

// pages
import MarketScreen from '../screens/Market/MarketScreen';
import SigninScreen from '../screens/Members/SigninScreen';
import SignupScreen from '../screens/Members/SignupScreen';
import ForgotScreen from '../screens/Members/ForgotScreen';
import ProfileScreen from '../screens/Members/ProfileScreen';
import CapitalScreen from '../screens/Capital/CapitalScreen';
import NotFoundScreen from '../screens/NotFound/NotFoundScreen';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import TransactionsScreen from '../screens/Transactions/TransactionsScreen';

/**
 * A wrapper to protect private routes.
 * If the user is not authenticated, they're redirected to login.
 */
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useStore();
  if (!user) {
    return <Navigate to='/' replace />;
  }
  return <>{children}</>;
};

const Navigation: React.FC = () => (
  <Routes>
    {/* Public Routes */}
    <Route path='/' element={<MarketScreen />} />
    <Route path='/login' element={<SigninScreen />} />
    <Route path='/members/signup' element={<SignupScreen />} />
    <Route path='/members/forgot-password' element={<ForgotScreen />} />

    {/* Protected Private Routes */}
    <Route path='/members' element={<ProtectedRoute><ProfileScreen /></ProtectedRoute>} />
    <Route path='/capital' element={<ProtectedRoute><CapitalScreen /></ProtectedRoute>} />
    <Route path='/dashboard' element={<ProtectedRoute><DashboardScreen /></ProtectedRoute>} />
    <Route path='/transactions' element={<ProtectedRoute><TransactionsScreen /></ProtectedRoute>} />
    
    {/* Explicit Market Catch (still public) */}
    <Route path='/market' element={<MarketScreen />} />
    
    <Route path='*' element={<NotFoundScreen />} />
  </Routes>
);

export default Navigation;
