import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { 
  Package, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Truck,
  ShoppingBag,
  Calendar,
  CreditCard,
  MapPin,
  ChevronDown,
  ChevronUp,
  MessageSquare
} from 'lucide-react';

const OrderHistory = () => {
  const { orders, loading } = useOrders();
  const { isAuthenticated } = useAuth();
  const [expandedOrder, setExpandedOrder] = useState(null);

  const getStatusConfig = (status) => {
    const configs = {
      'pendiente': {
        color: 'yellow',
        gradient: 'from-yellow-500 to-orange-500',
        bg: 'bg-yellow-100',
        text: 'text-yellow-700',
        icon: Clock,
        label: 'Pendiente'
      },
      'en-proceso': {
        color: 'blue',
        gradient: 'from-blue-500 to-cyan-500',
        bg: 'bg-blue-100',
        text: 'text-blue-700',
        icon: Package,
        label: 'En Proceso'
      },
      'enviado': {
        color: 'purple',
        gradient: 'from-purple-500 to-pink-500',
        bg: 'bg-purple-100',
        text: 'text-purple-700',
        icon: Truck,
        label: 'Enviado'
      },
      'entregado': {
        color: 'green',
        gradient: 'from-green-500 to-emerald-500',
        bg: 'bg-green-100',
        text: 'text-green-700',
        icon: CheckCircle,
        label: 'Entregado'
      },
      'cancelado': {
        color: 'red',
        gradient: 'from-red-500 to-pink-500',
        bg: 'bg-red-100',
        text: 'text-red-700',
        icon: XCircle,
        label: 'Cancelado'
      }
    };
    return configs[status] || configs['pendiente'];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-MX', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 py-20 px-4 flex items-center justify-center">
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-12 text-center max-w-md">
          <ShoppingBag size={80} className="mx-auto text-purple-400 mb-6" />
          <h2 className="text-3xl font-black text-gray-800 mb-4">Inicia Sesión</h2>
          <p className="text-gray-600 mb-8">Debes iniciar sesión para ver tu historial de pedidos</p>
          <Link 
            to="/login" 
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-2xl font-bold hover:shadow-2xl transition-all transform hover:scale-105"
          >
            Iniciar Sesión
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 py-20 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto mb-4"></div>
          <p className="text-lg font-semibold text-purple-800">Cargando pedidos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 py-20 px-4 relative overflow-hidden">
      
      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl shadow-2xl p-8 mb-8 text-white">
          <div className="flex items-center justify-center gap-3 mb-4">
            <ShoppingBag size={40} className="animate-bounce" />
            <h1 className="text-5xl font-black text-center">
              Mis Pedidos
            </h1>
          </div>
          <p className="text-center text-lg text-purple-100">Historial completo de tus compras</p>
          <div className="mt-6 flex justify-center gap-3">
            <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
              📦 {orders.length} Pedidos
            </div>
          </div>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-12 text-center">
            <Package size={80} className="mx-auto text-gray-400 mb-6" />
            <h2 className="text-3xl font-black text-gray-800 mb-4">No tienes pedidos aún</h2>
            <p className="text-gray-600 mb-8">¡Comienza a comprar y realiza tu primer pedido!</p>
            <Link 
              to="/products" 
              className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-2xl font-bold hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Ir a Productos
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((order) => {
              const statusConfig = getStatusConfig(order.status);
              const StatusIcon = statusConfig.icon;
              const isExpanded = expandedOrder === order.id;

              return (
                <div 
                  key={order.id} 
                  className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl border-2 border-purple-200 overflow-hidden hover:shadow-2xl transition-all"
                >
                  {/* Order Header */}
                  <div 
                    className="p-6 cursor-pointer hover:bg-purple-50/50 transition-colors"
                    onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${statusConfig.gradient} flex items-center justify-center`}>
                          <StatusIcon size={28} className="text-white" />
                        </div>
                        <div>
                          <h3 className="font-black text-xl text-gray-800">Pedido #{order.orderNumber}</h3>
                          <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {formatDate(order.createdAt)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Package size={14} />
                              {order.items?.length || 0} productos
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className={`px-4 py-2 ${statusConfig.bg} ${statusConfig.text} rounded-full font-bold text-sm mb-2`}>
                            {statusConfig.label}
                          </div>
                          <div className="font-black text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                            ${order.total?.toFixed(2)}
                          </div>
                        </div>
                        {isExpanded ? <ChevronUp size={24} className="text-gray-400" /> : <ChevronDown size={24} className="text-gray-400" />}
                      </div>
                    </div>
                  </div>

                  {/* Order Details (Expandable) */}
                  {isExpanded && (
                    <div className="border-t-2 border-purple-100 p-6 bg-gradient-to-br from-purple-50/50 to-pink-50/50">
                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        {/* Shipping Info */}
                        <div className="bg-white rounded-2xl p-5 border-2 border-purple-100">
                          <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center gap-2">
                            <MapPin size={20} className="text-purple-600" />
                            Información de Envío
                          </h4>
                          <div className="space-y-2 text-sm text-gray-700">
                            <p><strong>Nombre:</strong> {order.nombre} {order.apellido}</p>
                            <p><strong>Teléfono:</strong> {order.telefono}</p>
                            <p><strong>Email:</strong> {order.email}</p>
                            <p><strong>Dirección:</strong> {order.direccion}</p>
                            <p><strong>Ciudad:</strong> {order.ciudad}, {order.estado}</p>
                            <p><strong>C.P.:</strong> {order.codigoPostal}</p>
                            {order.referencias && <p><strong>Referencias:</strong> {order.referencias}</p>}
                          </div>
                        </div>

                        {/* Payment Info */}
                        <div className="bg-white rounded-2xl p-5 border-2 border-purple-100">
                          <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center gap-2">
                            <CreditCard size={20} className="text-purple-600" />
                            Detalles del Pedido
                          </h4>
                          <div className="space-y-2 text-sm text-gray-700">
                            <p><strong>Método de Pago:</strong> {order.metodoPago === 'efectivo' ? '💵 Efectivo' : order.metodoPago === 'tarjeta' ? '💳 Tarjeta' : order.metodoPago === 'transferencia' ? '🏦 Transferencia' : '🅿️ PayPal'}</p>
                            <p><strong>Tipo de Envío:</strong> {order.tipoEnvio === 'express' ? '⚡ Express' : order.tipoEnvio === 'recoger' ? '🏪 Recoger en tienda' : '📦 Estándar'}</p>
                            <div className="mt-4 pt-3 border-t border-purple-200 space-y-1">
                              <div className="flex justify-between">
                                <span>Subtotal:</span>
                                <span className="font-semibold">${order.subtotal?.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Envío:</span>
                                <span className="font-semibold">${order.shippingCost?.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between text-lg font-bold text-purple-700 pt-2 border-t border-purple-200">
                                <span>Total:</span>
                                <span>${order.total?.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Products */}
                      <div className="bg-white rounded-2xl p-5 border-2 border-purple-100">
                        <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center gap-2">
                          <Package size={20} className="text-purple-600" />
                          Productos ({order.items?.length || 0})
                        </h4>
                        <div className="space-y-3">
                          {order.items?.map((item, index) => (
                            <div key={index} className="flex gap-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                              <div className="w-20 h-20 rounded-xl overflow-hidden bg-white border-2 border-purple-200">
                                <img 
                                  src={item.image} 
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1">
                                <h5 className="font-bold text-gray-800">{item.name}</h5>
                                <div className="flex gap-2 text-xs text-gray-600 mt-1">
                                  {item.selectedColor && (
                                    <span className="flex items-center gap-1 px-2 py-1 bg-white rounded-full">
                                      <div className="w-3 h-3 rounded-full border" style={{ backgroundColor: item.selectedColor }}></div>
                                      {item.selectedColor}
                                    </span>
                                  )}
                                  {item.size && <span className="px-2 py-1 bg-white rounded-full">Talla: {item.size}</span>}
                                  <span className="px-2 py-1 bg-white rounded-full">x{item.quantity}</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-purple-700">${(item.price * item.quantity).toFixed(2)}</p>
                                <p className="text-xs text-gray-500">${item.price.toFixed(2)} c/u</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {order.notas && (
                        <div className="mt-4 bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4">
                          <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                            <MessageSquare size={18} className="text-yellow-600" />
                            Notas del pedido
                          </h4>
                          <p className="text-sm text-gray-700">{order.notas}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
