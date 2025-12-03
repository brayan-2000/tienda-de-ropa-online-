import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { 
  Package, 
  ShoppingBag, 
  Users, 
  DollarSign, 
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  LogOut,
  Home,
  Settings,
  BarChart3,
  Clock,
  CheckCircle,
  XCircle,
  Truck
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, userData, logout } = useAuth();
  const { getAllOrders, getOrderStats, updateOrderStatus } = useOrders();
  const [activeTab, setActiveTab] = useState('overview');
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);

  const loadOrdersData = React.useCallback(() => {
    const allOrders = getAllOrders();
    const orderStats = getOrderStats();
    setOrders(allOrders);
    setStats(orderStats);
  }, [getAllOrders, getOrderStats]);

  // Verificar si es empleado
  useEffect(() => {
    if (userData && userData.userType !== 'empleado') {
      navigate('/');
    }
  }, [userData, navigate]);

  // Cargar pedidos y estadísticas
  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    loadOrdersData();
  }, [loadOrdersData]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleStatusChange = async (orderId, newStatus) => {
    await updateOrderStatus(orderId, newStatus);
    loadOrdersData(); // Recargar datos
  };

  const getStatusConfig = (status) => {
    const configs = {
      'pendiente': { color: 'bg-yellow-100 text-yellow-700', icon: Clock, label: 'Pendiente' },
      'en-proceso': { color: 'bg-blue-100 text-blue-700', icon: Package, label: 'En Proceso' },
      'enviado': { color: 'bg-purple-100 text-purple-700', icon: Truck, label: 'Enviado' },
      'entregado': { color: 'bg-green-100 text-green-700', icon: CheckCircle, label: 'Entregado' },
      'cancelado': { color: 'bg-red-100 text-red-700', icon: XCircle, label: 'Cancelado' }
    };
    return configs[status] || configs['pendiente'];
  };

  const dashboardStats = [
    { label: 'Ventas Totales', value: `$${stats?.totalVentas?.toFixed(2) || '0.00'}`, icon: DollarSign, color: 'from-green-500 to-emerald-600', change: `${stats?.total || 0} pedidos` },
    { label: 'Pedidos Pendientes', value: stats?.pendientes || 0, icon: Clock, color: 'from-yellow-500 to-orange-600', change: 'Requieren atención' },
    { label: 'En Proceso', value: stats?.enProceso || 0, icon: Package, color: 'from-blue-500 to-indigo-600', change: 'Preparando' },
    { label: 'Entregados', value: stats?.entregados || 0, icon: CheckCircle, color: 'from-purple-500 to-pink-600', change: 'Completados' },
  ];

  const recentOrders = orders
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 10);

  if (!userData || userData.userType !== 'empleado') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Acceso Denegado</h2>
          <p className="text-gray-600 mb-4">Solo empleados pueden acceder a esta sección</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700"
          >
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-purple-900 to-pink-900 text-white p-6 shadow-2xl">
        <div className="mb-8">
          <h1 className="text-2xl font-black mb-2">Panel Admin</h1>
          <p className="text-purple-200 text-sm">Luxe Line</p>
        </div>

        {/* User Info */}
        <div className="mb-8 p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center text-xl font-bold">
              {user?.name?.charAt(0) || 'E'}
            </div>
            <div>
              <p className="font-bold">{user?.name || 'Empleado'}</p>
              <p className="text-xs text-purple-200">👔 Empleado</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'overview'
                ? 'bg-white text-purple-900 shadow-lg'
                : 'text-purple-100 hover:bg-white/10'
            }`}
          >
            <BarChart3 size={20} />
            Dashboard
          </button>
          
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'products'
                ? 'bg-white text-purple-900 shadow-lg'
                : 'text-purple-100 hover:bg-white/10'
            }`}
          >
            <Package size={20} />
            Productos
          </button>
          
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-white text-purple-900 shadow-lg'
                : 'text-purple-100 hover:bg-white/10'
            }`}
          >
            <ShoppingBag size={20} />
            Pedidos
          </button>

          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-purple-100 hover:bg-white/10 transition-all"
          >
            <Home size={20} />
            Ir a la Tienda
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-red-300 hover:bg-red-500/20 transition-all mt-8"
          >
            <LogOut size={20} />
            Cerrar Sesión
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            {activeTab === 'overview' && 'Dashboard General'}
            {activeTab === 'products' && 'Gestión de Productos'}
            {activeTab === 'orders' && 'Gestión de Pedidos'}
          </h2>
          <p className="text-gray-600">
            {activeTab === 'overview' && 'Resumen de la actividad de tu tienda'}
            {activeTab === 'products' && 'Administra tu inventario de productos'}
            {activeTab === 'orders' && 'Revisa y gestiona los pedidos de clientes'}
          </p>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {dashboardStats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl shadow-xl p-6 border-2 border-purple-100 hover:scale-105 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <stat.icon size={28} className="text-white" />
                    </div>
                    <span className="text-green-600 font-bold text-sm bg-green-50 px-3 py-1 rounded-full">
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-black text-slate-800">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Recent Orders Table */}
            <div className="bg-white rounded-3xl shadow-xl p-6 border-2 border-purple-100">
              <h3 className="text-xl font-black text-slate-800 mb-4 flex items-center gap-2">
                <ShoppingBag size={24} className="text-purple-600" />
                Pedidos Recientes
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4 font-bold text-gray-700">ID Pedido</th>
                      <th className="text-left py-3 px-4 font-bold text-gray-700">Cliente</th>
                      <th className="text-left py-3 px-4 font-bold text-gray-700">Items</th>
                      <th className="text-left py-3 px-4 font-bold text-gray-700">Total</th>
                      <th className="text-left py-3 px-4 font-bold text-gray-700">Estado</th>
                      <th className="text-left py-3 px-4 font-bold text-gray-700">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center py-8 text-gray-500">
                          No hay pedidos aún
                        </td>
                      </tr>
                    ) : (
                      recentOrders.map((order) => {
                        const statusConfig = getStatusConfig(order.status);
                        const StatusIcon = statusConfig.icon;
                        return (
                          <tr key={order.id} className="border-b border-gray-100 hover:bg-purple-50/50 transition-colors">
                            <td className="py-4 px-4 font-semibold text-purple-700">#{order.orderNumber}</td>
                            <td className="py-4 px-4 text-gray-800">{order.userName}</td>
                            <td className="py-4 px-4 text-gray-600">{order.items?.length || 0} items</td>
                            <td className="py-4 px-4 font-bold text-gray-900">${order.total?.toFixed(2)}</td>
                            <td className="py-4 px-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit ${statusConfig.color}`}>
                                <StatusIcon size={14} />
                                {statusConfig.label}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <select
                                value={order.status}
                                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                className="px-3 py-1 border-2 border-purple-200 rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500"
                              >
                                <option value="pendiente">Pendiente</option>
                                <option value="en-proceso">En Proceso</option>
                                <option value="enviado">Enviado</option>
                                <option value="entregado">Entregado</option>
                                <option value="cancelado">Cancelado</option>
                              </select>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-3xl shadow-xl p-6 border-2 border-purple-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-slate-800">Lista de Productos</h3>
              <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold shadow-lg hover:scale-105 transition-all">
                <Plus size={20} />
                Agregar Producto
              </button>
            </div>
            <p className="text-gray-600 text-center py-12">
              Módulo de gestión de productos en desarrollo...
            </p>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3xl shadow-xl p-6 border-2 border-purple-100">
            <h3 className="text-2xl font-black text-slate-800 mb-6">Todos los Pedidos</h3>
            <p className="text-gray-600 text-center py-12">
              Módulo de gestión de pedidos en desarrollo...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
