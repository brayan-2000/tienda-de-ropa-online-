import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { 
  CreditCard, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Home,
  CheckCircle,
  AlertCircle,
  ShoppingBag,
  Smartphone
} from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const { items: cart = [], getCartTotal = () => 0, clearCart } = useCart() || {};
  const { createOrder } = useOrders();
  const { user } = useAuth();
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });
  const [formData, setFormData] = useState({
    nombre: user?.name || '',
    email: user?.email || '',
    telefono: '',
    direccion: '',
    ciudad: '',
    distrito: '',
    referencia: '',
    metodoPago: 'tarjeta' // tarjeta, yape, plin
  });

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
    
    if (!formData.nombre || !formData.telefono || !formData.direccion || !formData.ciudad) {
      showNotification('error', 'Por favor complete todos los campos requeridos');
      return;
    }

    if (cart.length === 0) {
      showNotification('error', 'Tu carrito está vacío');
      return;
    }

    const orderData = {
      ...formData,
      items: cart,
      subtotal: getCartTotal(),
      shippingCost: 0,
      total: getCartTotal()
    };

    const result = await createOrder(orderData);

    if (result.success) {
      showNotification('success', `¡Pedido #${result.order.orderNumber} creado exitosamente!`);
      await clearCart();
      
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } else {
      showNotification('error', 'Error al crear el pedido. Intenta nuevamente.');
    }
  };

  const total = getCartTotal();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-purple-50 py-20 px-4 relative overflow-hidden">
      
      {/* Notification */}
      {notification.show && (
        <div className={`fixed top-5 right-5 z-50 px-6 py-4 rounded-2xl text-white flex items-center gap-3 shadow-2xl ${
          notification.type === 'success' ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-red-500 to-pink-600'
        } animate-[slideIn_0.3s_ease-out]`}>
          {notification.type === 'success' ? <CheckCircle size={22} /> : <AlertCircle size={22} />}
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl shadow-2xl p-8 mb-8 text-white border-4 border-white/30">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CreditCard size={50} className="animate-pulse drop-shadow-lg" />
            <h1 className="text-5xl font-black text-center drop-shadow-lg">
              Proceder al Pago
            </h1>
          </div>
          <p className="text-center text-xl text-white/90 font-semibold">Completa tus datos para finalizar la compra</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Resumen del Pedido */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-orange-200 lg:sticky lg:top-24">
              <h2 className="font-black text-3xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="text-white" size={28} />
                </div>
                Resumen del Pedido
              </h2>

              {/* Productos */}
              <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
                {cart.map((item, index) => (
                  <div key={index} className="flex gap-3 p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border-2 border-orange-200 shadow-sm">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover border-2 border-orange-300 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-base text-gray-800">{item.name}</h4>
                      <p className="text-sm text-gray-600 font-semibold">Talla: {item.size}</p>
                      <p className="text-sm font-bold text-orange-600 mt-1">
                        ${item.price.toFixed(2)} x {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="border-t-4 border-orange-300 pt-6 bg-gradient-to-br from-orange-50 to-red-50 -mx-8 -mb-8 px-8 pb-8 rounded-b-3xl">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-800 font-black text-lg">Subtotal:</span>
                  <span className="text-gray-900 font-black text-lg">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-800 font-black text-lg">Envío:</span>
                  <span className="text-green-600 font-black text-lg">GRATIS</span>
                </div>
                <div className="border-t-4 border-orange-300 pt-4 bg-white -mx-8 px-8 py-6 rounded-2xl shadow-inner">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-black text-gray-900">Total:</span>
                    <span className="text-4xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario de Pago */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Información Personal */}
              <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-200">
                <h2 className="font-black text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <User className="text-white" size={28} />
                  </div>
                  Información Personal
                </h2>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-black text-gray-800 mb-2">
                      <User size={16} className="inline mr-1 text-blue-600" />
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border-3 border-gray-300 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all text-gray-800 font-semibold bg-gray-50"
                      placeholder="Juan Pérez"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-black text-gray-800 mb-2">
                      <Mail size={16} className="inline mr-1 text-blue-600" />
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border-3 border-gray-300 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all text-gray-800 font-semibold bg-gray-50"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-black text-gray-800 mb-2">
                      <Phone size={16} className="inline mr-1 text-blue-600" />
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border-3 border-gray-300 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all text-gray-800 font-semibold bg-gray-50"
                      placeholder="999 999 999"
                    />
                  </div>
                </div>
              </div>

              {/* Dirección de Entrega */}
              <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-green-200">
                <h2 className="font-black text-3xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                    <MapPin className="text-white" size={28} />
                  </div>
                  Dirección de Entrega
                </h2>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-black text-gray-800 mb-2">
                      <Home size={16} className="inline mr-1 text-green-600" />
                      Dirección Completa *
                    </label>
                    <input
                      type="text"
                      name="direccion"
                      value={formData.direccion}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border-3 border-gray-300 rounded-xl focus:border-green-600 focus:ring-4 focus:ring-green-200 focus:outline-none transition-all text-gray-800 font-semibold bg-gray-50"
                      placeholder="Av. Principal 123, Dpto. 456"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-black text-gray-800 mb-2">
                        <MapPin size={16} className="inline mr-1 text-green-600" />
                        Ciudad *
                      </label>
                      <input
                        type="text"
                        name="ciudad"
                        value={formData.ciudad}
                        onChange={handleChange}
                        required
                        className="w-full px-5 py-4 border-3 border-gray-300 rounded-xl focus:border-green-600 focus:ring-4 focus:ring-green-200 focus:outline-none transition-all text-gray-800 font-semibold bg-gray-50"
                        placeholder="Lima"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-black text-gray-800 mb-2">
                        <MapPin size={16} className="inline mr-1 text-green-600" />
                        Distrito
                      </label>
                      <input
                        type="text"
                        name="distrito"
                        value={formData.distrito}
                        onChange={handleChange}
                        className="w-full px-5 py-4 border-3 border-gray-300 rounded-xl focus:border-green-600 focus:ring-4 focus:ring-green-200 focus:outline-none transition-all text-gray-800 font-semibold bg-gray-50"
                        placeholder="Miraflores"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-black text-gray-800 mb-2">
                      Referencias
                    </label>
                    <textarea
                      name="referencia"
                      value={formData.referencia}
                      onChange={handleChange}
                      rows="3"
                      className="w-full px-5 py-4 border-3 border-gray-300 rounded-xl focus:border-green-600 focus:ring-4 focus:ring-green-200 focus:outline-none transition-all resize-none text-gray-800 font-semibold bg-gray-50"
                      placeholder="Ej: Casa verde, al lado del parque..."
                    />
                  </div>
                </div>
              </div>

              {/* Método de Pago */}
              <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-purple-200">
                <h2 className="font-black text-3xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <CreditCard className="text-white" size={28} />
                  </div>
                  Método de Pago
                </h2>
                
                <div className="grid md:grid-cols-3 gap-4">
                  <label className={`relative p-6 border-3 rounded-2xl cursor-pointer transition-all hover:scale-105 ${
                    formData.metodoPago === 'tarjeta'
                      ? 'border-blue-600 bg-gradient-to-br from-blue-100 to-blue-50 shadow-2xl ring-4 ring-blue-300'
                      : 'border-gray-300 bg-white hover:border-blue-400 hover:shadow-lg'
                  }`}>
                    <input
                      type="radio"
                      name="metodoPago"
                      value="tarjeta"
                      checked={formData.metodoPago === 'tarjeta'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div className="text-center">
                      <CreditCard size={40} className={`mx-auto mb-3 ${formData.metodoPago === 'tarjeta' ? 'text-blue-600' : 'text-gray-400'}`} />
                      <div className="font-bold text-gray-800">Tarjeta</div>
                      <div className="text-xs text-gray-600 mt-1">Débito / Crédito</div>
                    </div>
                  </label>

                  <label className={`relative p-6 border-3 rounded-2xl cursor-pointer transition-all hover:scale-105 ${
                    formData.metodoPago === 'yape'
                      ? 'border-purple-600 bg-gradient-to-br from-purple-100 to-purple-50 shadow-2xl ring-4 ring-purple-300'
                      : 'border-gray-300 bg-white hover:border-purple-400 hover:shadow-lg'
                  }`}>
                    <input
                      type="radio"
                      name="metodoPago"
                      value="yape"
                      checked={formData.metodoPago === 'yape'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div className="text-center">
                      <Smartphone size={40} className={`mx-auto mb-3 ${formData.metodoPago === 'yape' ? 'text-purple-600' : 'text-gray-400'}`} />
                      <div className="font-bold text-gray-800">Yape</div>
                      <div className="text-xs text-gray-600 mt-1">Pago móvil</div>
                    </div>
                  </label>

                  <label className={`relative p-6 border-3 rounded-2xl cursor-pointer transition-all hover:scale-105 ${
                    formData.metodoPago === 'plin'
                      ? 'border-green-600 bg-gradient-to-br from-green-100 to-green-50 shadow-2xl ring-4 ring-green-300'
                      : 'border-gray-300 bg-white hover:border-green-400 hover:shadow-lg'
                  }`}>
                    <input
                      type="radio"
                      name="metodoPago"
                      value="plin"
                      checked={formData.metodoPago === 'plin'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div className="text-center">
                      <Smartphone size={40} className={`mx-auto mb-3 ${formData.metodoPago === 'plin' ? 'text-green-600' : 'text-gray-400'}`} />
                      <div className="font-bold text-gray-800">Plin</div>
                      <div className="text-xs text-gray-600 mt-1">Pago móvil</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Botón de Enviar */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 text-white py-5 px-6 rounded-2xl font-black text-xl shadow-2xl hover:shadow-green-500/50 hover:scale-105 transition-all transform active:scale-95 flex items-center justify-center gap-3"
              >
                <CheckCircle size={24} />
                Confirmar y Pagar
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
