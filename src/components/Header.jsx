import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { getCartItemsCount } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="bg-gradient-to-r from-slate-600 to-gray-600 shadow-lg border-b border-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-white hover:text-gray-200">
              Luxe Line
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-white hover:text-gray-200 px-3 py-2 text-sm font-medium transition-colors">
              Inicio
            </Link>
            <Link to="/products" className="text-white hover:text-gray-200 px-3 py-2 text-sm font-medium transition-colors">
              Productos
            </Link>
            <Link to="/about" className="text-white hover:text-gray-200 px-3 py-2 text-sm font-medium transition-colors">
              Nosotros
            </Link>
            {isAuthenticated && (
              <Link to="/orders" className="text-white hover:text-gray-200 px-3 py-2 text-sm font-medium transition-colors">
                Mis Pedidos
              </Link>
            )}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar productos..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </form>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {/* Wishlist */}
            <button className="text-white hover:text-gray-200 transition-colors">
              <Heart className="h-6 w-6" />
            </button>

            {/* Cart */}
            <Link to="/checkout" className="relative text-white hover:text-gray-200 transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-gray-700 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartItemsCount()}
                </span>
              )}
            </Link>

            {/* User Menu */}
            <div className="relative">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <div className="hidden md:block text-right">
                    <span className="text-sm text-white font-semibold">Hola, {user?.name}</span>
                    {userData?.userType === 'empleado' && (
                      <Link to="/admin" className="block text-xs text-purple-200 hover:text-white">
                        👔 Panel Admin
                      </Link>
                    )}
                  </div>
                  <button
                    onClick={logout}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg transition-colors font-semibold"
                  >
                    Salir
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors font-semibold flex items-center gap-2"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden md:inline">Iniciar Sesión</span>
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700 hover:text-gray-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
              <Link to="/" className="block px-3 py-2 text-white hover:text-gray-200">
                Inicio
              </Link>
              <Link to="/products" className="block px-3 py-2 text-white hover:text-gray-200">
                Productos
              </Link>
              <Link to="/about" className="block px-3 py-2 text-white hover:text-gray-200">
                Nosotros
              </Link>
              <Link to="/order" className="block px-3 py-2 text-white hover:text-gray-200">
                Pedidos
              </Link>
              {/* Mobile Search */}
              <div className="px-3 py-2">
                <form onSubmit={handleSearch} className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar productos..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;