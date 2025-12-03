import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  CreditCard, 
  MessageSquare,
  Send,
  CheckCircle,
  AlertCircle,
  ShoppingCart,
  Truck
} from 'lucide-react';

const Order = () => {
  const navigate = useNavigate();
  const { items: cart = [], getCartTotal = () => 0, clearCart } = useCart() || {};
  const { createOrder } = useOrders();
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    direccion: '',
    ciudad: '',
    estado: '',
    codigoPostal: '',
    referencias: '',
    tipoEnvio: 'estandar',
    metodoPago: 'efectivo',
    notas: ''
  });

  console.log('Order component loaded', { cart, total: getCartTotal() });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const showNotification = (type, message) => {
    setNotification({ show: true, type, message });
    setTimeout(() => {
      setNotification({ show: false, type: '', message: '' });
    }, 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.nombre || !formData.apellido || !formData.telefono || !formData.direccion) {
      showNotification('error', 'Por favor complete todos los campos requeridos');
      return;
    }

    if (cart.length === 0) {
      showNotification('error', 'Tu carrito está vacío');
      return;
    }

    // Crear el pedido
    const orderData = {
      ...formData,
      items: cart,
      subtotal: total,
      shippingCost,
      total: finalTotal
    };

    const result = await createOrder(orderData);

    if (result.success) {
      showNotification('success', `¡Pedido #${result.order.orderNumber} creado exitosamente! Nos contactaremos pronto.`);
      
      // Limpiar el carrito
      await clearCart();
      
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } else {
      showNotification('error', 'Error al crear el pedido. Intenta nuevamente.');
    }
  };

  const total = getCartTotal();
  const shippingCost = formData.tipoEnvio === 'express' ? 100 : formData.tipoEnvio === 'recoger' ? 0 : (total > 500 ? 0 : 50);
  const finalTotal = total + shippingCost;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 py-20 px-4 relative overflow-hidden">
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      
      {/* Notification */}
      {notification.show && (
        <div className={`fixed top-5 right-5 z-50 px-6 py-4 rounded-2xl text-white flex items-center gap-3 shadow-2xl backdrop-blur-sm ${
          notification.type === 'success' ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-red-500 to-pink-600'
        } animate-[slideIn_0.3s_ease-out]`}>
          {notification.type === 'success' ? <CheckCircle size={22} /> : <AlertCircle size={22} />}
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl shadow-2xl p-8 mb-8 text-white">
          <div className="flex items-center justify-center gap-3 mb-4">
            <ShoppingCart size={40} className="animate-bounce" />
            <h1 className="text-5xl font-black text-center">
              Completar Pedido
            </h1>
          </div>
          <p className="text-center text-lg text-purple-100">Estás a un paso de recibir tus productos favoritos</p>
          <div className="mt-6 flex justify-center gap-3">
            <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
              ⚡ Envío Rápido
            </div>
            <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
              🔒 Pago Seguro
            </div>
            <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
              ✨ Garantía Total
            </div>
          </div>
        </div>

        {/* Products in Cart */}
        {cart.length > 0 && (
          <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 mb-8 border-2 border-purple-200">
            <h2 className="font-black text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <ShoppingCart size={20} className="text-white" />
              </div>
              Productos en tu Carrito ({cart.length})
            </h2>
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}`} 
                     className="flex gap-4 p-5 bg-gradient-to-r from-purple-50 via-pink-50 to-blue-50 rounded-2xl border-2 border-purple-100 hover:border-purple-300 hover:shadow-lg transition-all">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-white border-2 border-purple-200 shadow-md">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-slate-800">{item.name}</h3>
                    <div className="flex gap-3 text-sm text-gray-600 mt-2">
                      <span className="flex items-center gap-1 px-3 py-1 bg-white rounded-full border border-purple-200">
                        <div className="w-4 h-4 rounded-full border-2 border-gray-300 shadow-sm" style={{ backgroundColor: item.selectedColor }}></div>
                        {item.selectedColor}
                      </span>
                      <span className="px-3 py-1 bg-white rounded-full border border-purple-200">Talla: {item.selectedSize}</span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm font-semibold text-gray-700 px-3 py-1 bg-purple-100 rounded-full">Cantidad: {item.quantity}</span>
                      <span className="font-black text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Order Summary */}
        <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl shadow-2xl p-8 mb-8 text-white">
          <h2 className="font-black text-2xl mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <CreditCard size={20} />
            </div>
            Resumen del Pedido
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between py-3 border-b border-white/20 text-lg">
              <span className="font-medium text-purple-100">Subtotal ({cart.length} productos)</span>
              <span className="font-bold">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-white/20 text-lg">
              <span className="font-medium text-purple-100">Costo de Envío</span>
              <span className="font-bold">{shippingCost === 0 ? <span className="text-green-300">¡Gratis! 🎉</span> : `$${shippingCost.toFixed(2)}`}</span>
            </div>
            {total > 500 && (
              <div className="text-sm bg-green-500/20 backdrop-blur-sm text-green-100 px-4 py-2 rounded-full flex items-center gap-2 border border-green-300">
                <CheckCircle size={16} />
                ¡Felicitaciones! Has obtenido envío gratis por compra mayor a $500
              </div>
            )}
            <div className="pt-4">
              <div className="flex justify-between text-3xl font-black">
                <span>Total a Pagar</span>
                <span className="text-yellow-300">${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Order Form */}
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border-2 border-purple-200">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Personal Info */}
            <div>
              <h3 className="font-black text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                <User size={24} className="text-purple-600" />
                Información Personal
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <label className="block text-sm font-bold text-purple-900 mb-2">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 focus:outline-none bg-purple-50/50 transition-all font-medium"
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="relative">
                  <label className="block text-sm font-bold text-purple-900 mb-2">
                    Apellido *
                  </label>
                  <input
                    type="text"
                    name="apellido"
                    value={formData.apellido}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 focus:outline-none bg-purple-50/50 transition-all font-medium"
                    placeholder="Tu apellido"
                  />
                </div>
                <div className="relative">
                  <label className="block text-sm font-bold text-purple-900 mb-2">
                    <Mail size={16} className="inline mr-1" />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 focus:outline-none bg-purple-50/50 transition-all font-medium"
                    placeholder="tu@email.com"
                  />
                </div>
                <div className="relative">
                  <label className="block text-sm font-bold text-purple-900 mb-2">
                    <Phone size={16} className="inline mr-1" />
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 focus:outline-none bg-purple-50/50 transition-all font-medium"
                    placeholder="123-456-7890"
                  />
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <h3 className="font-black text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                <MapPin size={24} className="text-blue-600" />
                Dirección de Envío
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-purple-900 mb-2">
                    Dirección Completa *
                  </label>
                  <input
                    type="text"
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border-2 border-blue-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 focus:outline-none bg-blue-50/50 transition-all font-medium"
                    placeholder="Calle, número, colonia"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-purple-900 mb-2">
                    Referencias de Ubicación
                  </label>
                  <input
                    type="text"
                    name="referencias"
                    value={formData.referencias}
                    onChange={handleChange}
                    className="w-full px-5 py-4 border-2 border-blue-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 focus:outline-none bg-blue-50/50 transition-all font-medium"
                    placeholder="Entre qué calles, puntos de referencia"
                  />
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-purple-900 mb-2">Ciudad</label>
                    <input
                      type="text"
                      name="ciudad"
                      value={formData.ciudad}
                      onChange={handleChange}
                      className="w-full px-5 py-4 border-2 border-blue-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 focus:outline-none bg-blue-50/50 transition-all font-medium"
                      placeholder="Tu ciudad"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-purple-900 mb-2">Estado</label>
                    <input
                      type="text"
                      name="estado"
                      value={formData.estado}
                      onChange={handleChange}
                      className="w-full px-5 py-4 border-2 border-blue-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 focus:outline-none bg-blue-50/50 transition-all font-medium"
                      placeholder="Estado"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-purple-900 mb-2">C.P.</label>
                    <input
                      type="text"
                      name="codigoPostal"
                      value={formData.codigoPostal}
                      onChange={handleChange}
                      className="w-full px-5 py-4 border-2 border-blue-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 focus:outline-none bg-blue-50/50 transition-all font-medium"
                      placeholder="12345"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping Type */}
            <div>
              <h3 className="font-black text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                <Truck size={24} className="text-green-600" />
                Tipo de Envío
              </h3>
              <div className="space-y-4">
                <label className={`group flex items-center justify-between p-6 border-3 rounded-2xl cursor-pointer transition-all hover:scale-105 ${
                  formData.tipoEnvio === 'estandar' ? 'border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 shadow-lg' : 'border-gray-300 bg-white hover:border-green-300'
                }`}>
                  <div className="flex items-center gap-4">
                    <input
                      type="radio"
                      name="tipoEnvio"
                      value="estandar"
                      checked={formData.tipoEnvio === 'estandar'}
                      onChange={handleChange}
                      className="w-5 h-5 text-green-600"
                    />
                    <div>
                      <div className="font-black text-lg text-slate-800">📦 Envío Estándar</div>
                      <div className="text-sm text-gray-600">5-7 días hábiles</div>
                    </div>
                  </div>
                  <span className="font-black text-2xl text-green-600">{total > 500 ? '¡Gratis!' : '$50'}</span>
                </label>
                
                <label className={`group flex items-center justify-between p-6 border-3 rounded-2xl cursor-pointer transition-all hover:scale-105 ${
                  formData.tipoEnvio === 'express' ? 'border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 shadow-lg' : 'border-gray-300 bg-white hover:border-green-300'
                }`}>
                  <div className="flex items-center gap-4">
                    <input
                      type="radio"
                      name="tipoEnvio"
                      value="express"
                      checked={formData.tipoEnvio === 'express'}
                      onChange={handleChange}
                      className="w-5 h-5 text-green-600"
                    />
                    <div>
                      <div className="font-black text-lg text-slate-800">⚡ Envío Express</div>
                      <div className="text-sm text-gray-600">2-3 días hábiles</div>
                    </div>
                  </div>
                  <span className="font-black text-2xl text-green-600">$100</span>
                </label>
                
                <label className={`group flex items-center justify-between p-6 border-3 rounded-2xl cursor-pointer transition-all hover:scale-105 ${
                  formData.tipoEnvio === 'recoger' ? 'border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 shadow-lg' : 'border-gray-300 bg-white hover:border-green-300'
                }`}>
                  <div className="flex items-center gap-4">
                    <input
                      type="radio"
                      name="tipoEnvio"
                      value="recoger"
                      checked={formData.tipoEnvio === 'recoger'}
                      onChange={handleChange}
                      className="w-5 h-5 text-green-600"
                    />
                    <div>
                      <div className="font-black text-lg text-slate-800">🏪 Recoger en Tienda</div>
                      <div className="text-sm text-gray-600">Disponible hoy</div>
                    </div>
                  </div>
                  <span className="font-black text-2xl text-green-600">¡Gratis!</span>
                </label>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <h3 className="font-black text-2xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                <CreditCard size={24} className="text-pink-600" />
                Método de Pago
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { value: 'efectivo', label: 'Efectivo', desc: 'Pago contra entrega', icon: '💵', color: 'from-green-500 to-emerald-600' },
                  { value: 'tarjeta', label: 'Tarjeta', desc: 'Crédito o débito', icon: '💳', color: 'from-blue-500 to-indigo-600' },
                  { value: 'transferencia', label: 'Transferencia', desc: 'Bancaria', icon: '🏦', color: 'from-purple-500 to-pink-600' },
                  { value: 'paypal', label: 'PayPal', desc: 'Pago en línea', icon: '🅿️', color: 'from-yellow-500 to-orange-600' }
                ].map((method) => (
                  <label
                    key={method.value}
                    className={`group relative overflow-hidden p-6 border-3 rounded-2xl cursor-pointer transition-all hover:scale-105 ${
                      formData.metodoPago === method.value ? `border-pink-500 bg-gradient-to-r ${method.color} shadow-2xl` : 'border-gray-300 bg-white hover:border-pink-300'
                    }`}
                  >
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <input
                          type="radio"
                          name="metodoPago"
                          value={method.value}
                          checked={formData.metodoPago === method.value}
                          onChange={handleChange}
                          className="w-5 h-5"
                        />
                        <span className="text-3xl">{method.icon}</span>
                        <span className={`font-black text-lg ${formData.metodoPago === method.value ? 'text-white' : 'text-slate-800'}`}>
                          {method.label}
                        </span>
                      </div>
                      <div className={`text-sm ml-8 ${formData.metodoPago === method.value ? 'text-white/90' : 'text-gray-600'}`}>
                        {method.desc}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-bold text-purple-900 mb-2">
                <MessageSquare size={16} className="inline mr-1" />
                Notas Adicionales
              </label>
              <textarea
                name="notas"
                value={formData.notas}
                onChange={handleChange}
                rows="4"
                className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 focus:outline-none bg-purple-50/50 transition-all font-medium resize-none"
                placeholder="Instrucciones especiales para tu pedido..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white py-6 px-8 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-2xl hover:scale-105 hover:shadow-3xl transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Send size={24} className="relative z-10" />
              <span className="relative z-10">Enviar Pedido Ahora</span>
              <span className="relative z-10 text-2xl">🚀</span>
            </button>
          </form>
        </div>

        {/* Quick Contact */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl shadow-2xl p-8 mt-8 text-white text-center">
          <h3 className="font-black text-2xl mb-3 flex items-center justify-center gap-3">
            <Phone size={28} className="animate-pulse" />
            ¿Prefieres Ordenar por Teléfono?
          </h3>
          <p className="text-blue-100 mb-6 text-lg">Nuestro equipo está listo para ayudarte</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/1234567890"
              className="group flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-bold shadow-xl hover:scale-110 transition-all"
            >
              <Phone size={22} />
              WhatsApp
              <span className="text-2xl group-hover:animate-bounce">💬</span>
            </a>
            <a
              href="tel:1234567890"
              className="group flex items-center gap-3 px-8 py-4 bg-white hover:bg-blue-50 text-blue-600 rounded-2xl font-bold shadow-xl hover:scale-110 transition-all"
            >
              <Phone size={22} />
              Llamar Ahora
              <span className="text-2xl group-hover:animate-bounce">📞</span>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes slideIn {
          0% { transform: translateX(100%); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .border-3 {
          border-width: 3px;
        }
      `}</style>
    </div>
  );
};

export default Order;
