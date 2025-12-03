import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, AlertCircle, Eye, EyeOff, LogIn, UserPlus } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { login, register, isAuthenticated, userData } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    userType: 'cliente' // 'cliente' o 'empleado'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirigir si ya está autenticado
  React.useEffect(() => {
    if (isAuthenticated) {
      if (userData?.userType === 'empleado') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [isAuthenticated, userData, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let result;
      
      if (isLogin) {
        // Login
        result = await login(formData.email, formData.password);
      } else {
        // Registro
        if (formData.password.length < 6) {
          setError('La contraseña debe tener al menos 6 caracteres');
          setLoading(false);
          return;
        }
        
        result = await register(formData.name, formData.email, formData.password, {
          userType: formData.userType
        });
      }

      if (result.success) {
        // Redirigir según el tipo de usuario
        const redirectPath = result.user?.userType === 'empleado' ? '/admin' : '/';
        
        // Pequeño delay para asegurar que el estado se actualice
        setTimeout(() => {
          navigate(redirectPath, { replace: true });
        }, 100);
      } else {
        setError(result.error || 'Error en la autenticación');
      }
    } catch (err) {
      setError('Error en la autenticación. Intenta nuevamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600 flex items-center justify-center py-12 px-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-soft-light filter blur-3xl opacity-40 animate-blob"></div>
      <div className="absolute top-40 left-10 w-72 h-72 bg-pink-400 rounded-full mix-blend-soft-light filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-blue-400 rounded-full mix-blend-soft-light filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>

      <div className="max-w-md w-full relative z-10">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-white/50">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-4">
              <User size={40} className="text-white" />
            </div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {isLogin ? '¡Bienvenido de vuelta!' : '¡Únete a nosotros!'}
            </h1>
            <p className="text-gray-600 mt-2">
              {isLogin ? 'Inicia sesión para continuar' : 'Crea tu cuenta para empezar'}
            </p>
          </div>

          {/* Toggle Login/Register */}
          <div className="flex gap-3 mb-6 bg-gradient-to-r from-gray-200 to-gray-300 p-2 rounded-2xl shadow-inner">
            <button
              type="button"
              onClick={() => {
                setIsLogin(true);
                setError('');
              }}
              className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all transform ${
                isLogin
                  ? 'bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white shadow-2xl scale-105'
                  : 'text-gray-800 hover:bg-white/50 hover:scale-102'
              }`}
            >
              <LogIn size={18} className="inline mr-2" />
              Iniciar Sesión
            </button>
            <button
              type="button"
              onClick={() => {
                setIsLogin(false);
                setError('');
              }}
              className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all transform ${
                !isLogin
                  ? 'bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white shadow-2xl scale-105'
                  : 'text-gray-800 hover:bg-white/50 hover:scale-102'
              }`}
            >
              <UserPlus size={18} className="inline mr-2" />
              Registrarse
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl flex items-center gap-3 text-red-700">
              <AlertCircle size={20} />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name (only for register) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-bold text-purple-900 mb-2">
                  <User size={16} className="inline mr-1" />
                  Nombre Completo
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required={!isLogin}
                  className="w-full px-5 py-4 border-3 border-purple-300 rounded-2xl focus:border-purple-600 focus:ring-4 focus:ring-purple-300 focus:outline-none bg-white shadow-sm transition-all font-medium text-gray-800"
                  placeholder="Juan Pérez"
                />
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-purple-900 mb-2">
                <Mail size={16} className="inline mr-1" />
                Correo Electrónico
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-5 py-4 border-3 border-purple-300 rounded-2xl focus:border-purple-600 focus:ring-4 focus:ring-purple-300 focus:outline-none bg-white shadow-sm transition-all font-medium text-gray-800"
                placeholder="tu@email.com"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-bold text-purple-900 mb-2">
                <Lock size={16} className="inline mr-1" />
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 border-3 border-purple-300 rounded-2xl focus:border-purple-600 focus:ring-4 focus:ring-purple-300 focus:outline-none bg-white shadow-sm transition-all font-medium text-gray-800 pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-purple-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* User Type (only for register) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-bold text-purple-900 mb-3">
                  Tipo de Cuenta
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`relative p-4 border-3 rounded-2xl cursor-pointer transition-all hover:scale-105 ${
                    formData.userType === 'cliente'
                      ? 'border-purple-600 bg-gradient-to-br from-purple-100 via-pink-100 to-purple-50 shadow-2xl ring-4 ring-purple-300'
                      : 'border-gray-300 bg-white hover:border-purple-400 hover:shadow-lg'
                  }`}>
                    <input
                      type="radio"
                      name="userType"
                      value="cliente"
                      checked={formData.userType === 'cliente'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div className="text-center">
                      <div className="text-3xl mb-2">🛍️</div>
                      <div className="font-bold text-slate-800">Cliente</div>
                      <div className="text-xs text-gray-600 mt-1">Comprar productos</div>
                    </div>
                  </label>

                  <label className={`relative p-4 border-3 rounded-2xl cursor-pointer transition-all hover:scale-105 ${
                    formData.userType === 'empleado'
                      ? 'border-purple-600 bg-gradient-to-br from-purple-100 via-pink-100 to-purple-50 shadow-2xl ring-4 ring-purple-300'
                      : 'border-gray-300 bg-white hover:border-purple-400 hover:shadow-lg'
                  }`}>
                    <input
                      type="radio"
                      name="userType"
                      value="empleado"
                      checked={formData.userType === 'empleado'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div className="text-center">
                      <div className="text-3xl mb-2">👔</div>
                      <div className="font-bold text-slate-800">Empleado</div>
                      <div className="text-xs text-gray-600 mt-1">Gestionar tienda</div>
                    </div>
                  </label>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white py-5 px-6 rounded-2xl font-black text-lg shadow-2xl hover:shadow-gray-800/50 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  Procesando...
                </span>
              ) : (
                isLogin ? '🔐 Iniciar Sesión' : '✨ Crear Cuenta'
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <Link to="/" className="text-sm text-purple-600 hover:text-purple-700 font-semibold">
              ← Volver a la tienda
            </Link>
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 p-5 bg-white rounded-2xl border-3 border-purple-300 shadow-xl">
          <p className="text-sm font-black text-center text-purple-800 mb-3">🔑 Cuentas de Prueba</p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-4 rounded-xl border-2 border-blue-400 shadow-md">
              <p className="font-black text-blue-900 mb-2 text-sm">👤 Cliente</p>
              <p className="text-gray-800 font-semibold">📧 cliente@test.com</p>
              <p className="text-gray-800 font-semibold">🔒 123456</p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-pink-50 p-4 rounded-xl border-2 border-purple-400 shadow-md">
              <p className="font-black text-purple-900 mb-2 text-sm">👔 Empleado</p>
              <p className="text-gray-800 font-semibold">📧 empleado@test.com</p>
              <p className="text-gray-800 font-semibold">🔒 123456</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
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

export default Login;
