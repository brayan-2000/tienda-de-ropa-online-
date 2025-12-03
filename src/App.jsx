import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { OrderProvider } from './context/OrderContext';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import PageLoader from './components/PageLoader';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import About from './pages/About';
import Order from './pages/Order';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import OrderHistory from './pages/OrderHistory';
import Checkout from './pages/Checkout';
import './App.css';

// Protected Route Component
function ProtectedRoute({ children, requireEmpleado = false }) {
  const { isAuthenticated, userData } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (requireEmpleado && userData?.userType !== 'empleado') {
    return <Navigate to="/" replace />;
  }
  
  return children;
}

function AppContent({ isCartOpen, setIsCartOpen }) {
  const [showLoader, setShowLoader] = React.useState(true);
  const location = useLocation();

  React.useEffect(() => {
    setShowLoader(true);
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {showLoader && <PageLoader />}
      <div className="App min-h-screen flex flex-col bg-gradient-to-br from-slate-600 via-gray-600 to-slate-700 text-gray-900">
            <Header />
            
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/about" element={<About />} />
                <Route path="/order" element={<Order />} />
                <Route path="/orders" element={<OrderHistory />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/categories/:category" element={<Products />} />
                <Route path="/login" element={<Login />} />
                <Route 
                  path="/admin" 
                  element={
                    <ProtectedRoute requireEmpleado={true}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route path="/checkout" element={
                  <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                      <h2 className="text-2xl font-bold mb-4">Página de Checkout</h2>
                      <p className="text-gray-600">Esta página está en desarrollo</p>
                    </div>
                  </div>
                } />
                <Route path="*" element={
                  <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                      <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
                      <p className="text-gray-600 mb-4">Página no encontrada</p>
                      <a href="/" className="text-blue-600 hover:text-blue-700 font-medium">
                        Volver al inicio
                      </a>
                    </div>
                  </div>
                } />
              </Routes>
            </main>

            <Footer />
            
            <CartDrawer 
              isOpen={isCartOpen} 
              onClose={() => setIsCartOpen(false)} 
            />
          </div>
    </>
  );
}
function App() {
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  return (
    <AuthProvider>
      <OrderProvider>
        <CartProvider setIsCartOpen={setIsCartOpen}>
          <Router>
            <AppContent isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
          </Router>
        </CartProvider>
      </OrderProvider>
    </AuthProvider>
  );
}

export default App;
