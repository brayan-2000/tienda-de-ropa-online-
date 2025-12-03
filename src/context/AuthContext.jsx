import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  loginUser as loginUserService, 
  registerUser as registerUserService, 
  logoutUser as logoutUserService, 
  loginWithGoogle as loginWithGoogleService,
  onAuthChange,
  getUserData
} from '../services/authService';

// Función para obtener mensajes de error más amigables
const getFirebaseErrorMessage = (errorCode) => {
  const errorMessages = {
    'auth/user-not-found': 'No existe una cuenta con este email',
    'auth/wrong-password': 'Contraseña incorrecta',
    'auth/email-already-in-use': 'Este email ya está registrado',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
    'auth/invalid-email': 'Email inválido',
    'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde',
    'auth/network-request-failed': 'Error de conexión. Verifica tu internet',
    'auth/popup-closed-by-user': 'Ventana cerrada por el usuario',
    'auth/cancelled-popup-request': 'Solicitud cancelada'
  };
  
  return errorMessages[errorCode] || 'Error de autenticación. Intenta nuevamente';
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState(null);

  // Mock users for demo (eliminar cuando conectes con Firebase real)
  const mockUsers = {
    'cliente@test.com': { password: '123456', name: 'Cliente Demo', userType: 'cliente', uid: 'client-1' },
    'empleado@test.com': { password: '123456', name: 'Empleado Demo', userType: 'empleado', uid: 'employee-1' }
  };

  // Cargar usuario desde localStorage al iniciar
  useEffect(() => {
    const savedUser = localStorage.getItem('luxe-user');
    const savedUserData = localStorage.getItem('luxe-user-data');
    
    if (savedUser && savedUserData) {
      setUser(JSON.parse(savedUser));
      setUserData(JSON.parse(savedUserData));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      
      // Mock login (reemplazar con Firebase real)
      const mockUser = mockUsers[email];
      
      if (!mockUser || mockUser.password !== password) {
        return { 
          success: false, 
          error: 'Email o contraseña incorrectos' 
        };
      }
      
      const userObj = {
        uid: mockUser.uid,
        email: email,
        name: mockUser.name
      };
      
      const userDataObj = {
        userType: mockUser.userType,
        name: mockUser.name
      };
      
      setUser(userObj);
      setUserData(userDataObj);
      setIsAuthenticated(true);
      
      // Guardar en localStorage
      localStorage.setItem('luxe-user', JSON.stringify(userObj));
      localStorage.setItem('luxe-user-data', JSON.stringify(userDataObj));
      
      return { success: true, user: { ...userObj, ...userDataObj } };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: 'Error en el inicio de sesión' 
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password, additionalData = {}) => {
    try {
      setLoading(true);
      
      // Mock register (reemplazar con Firebase real)
      if (mockUsers[email]) {
        return { 
          success: false, 
          error: 'Este email ya está registrado' 
        };
      }
      
      const userObj = {
        uid: `user-${Date.now()}`,
        email: email,
        name: name
      };
      
      const userDataObj = {
        userType: additionalData.userType || 'cliente',
        name: name
      };
      
      setUser(userObj);
      setUserData(userDataObj);
      setIsAuthenticated(true);
      
      // Guardar en localStorage
      localStorage.setItem('luxe-user', JSON.stringify(userObj));
      localStorage.setItem('luxe-user-data', JSON.stringify(userDataObj));
      
      return { success: true, user: { ...userObj, ...userDataObj } };
    } catch (error) {
      console.error('Register error:', error);
      return { 
        success: false, 
        error: 'Error en el registro' 
      };
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    try {
      setLoading(true);
      // Mock Google login
      return { 
        success: false, 
        error: 'Login con Google no disponible en modo demo' 
      };
    } catch (error) {
      console.error('Google login error:', error);
      return { 
        success: false, 
        error: getFirebaseErrorMessage(error.code) 
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      setUserData(null);
      setIsAuthenticated(false);
      
      // Limpiar localStorage
      localStorage.removeItem('luxe-user');
      localStorage.removeItem('luxe-user-data');
      
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    userData,
    isAuthenticated,
    loading,
    login,
    register,
    loginWithGoogle,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};