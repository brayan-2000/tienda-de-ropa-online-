import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Cargar pedidos del localStorage al montar
  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    try {
      const allOrders = JSON.parse(localStorage.getItem('luxe-orders') || '[]');
      
      if (isAuthenticated && user?.email) {
        // Filtrar pedidos del usuario actual
        const userOrders = allOrders.filter(order => order.userEmail === user.email);
        setOrders(userOrders);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error('Error loading orders:', error);
      setOrders([]);
    }
  }, [isAuthenticated, user]);

  const loadOrders = React.useCallback(() => {
    try {
      const allOrders = JSON.parse(localStorage.getItem('luxe-orders') || '[]');
      
      if (isAuthenticated && user?.email) {
        // Filtrar pedidos del usuario actual
        const userOrders = allOrders.filter(order => order.userEmail === user.email);
        setOrders(userOrders);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error('Error loading orders:', error);
      setOrders([]);
    }
  }, [isAuthenticated, user]);

  const createOrder = (orderData) => {
    try {
      setLoading(true);

      // Generar ID único para el pedido
      const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      const newOrder = {
        id: orderId,
        orderNumber: orderId.split('-')[1],
        userId: user?.uid || 'guest',
        userEmail: user?.email || orderData.email,
        userName: user?.name || `${orderData.nombre} ${orderData.apellido}`,
        status: 'pendiente',
        ...orderData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // Obtener todos los pedidos
      const allOrders = JSON.parse(localStorage.getItem('luxe-orders') || '[]');
      
      // Agregar nuevo pedido
      allOrders.push(newOrder);
      
      // Guardar en localStorage
      localStorage.setItem('luxe-orders', JSON.stringify(allOrders));
      
      // Actualizar estado local
      if (isAuthenticated && user?.email) {
        const userOrders = allOrders.filter(order => order.userEmail === user.email);
        setOrders(userOrders);
      }

      setLoading(false);
      return { success: true, order: newOrder };
    } catch (error) {
      console.error('Error creating order:', error);
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const getOrderById = (orderId) => {
    return orders.find(order => order.id === orderId);
  };

  const getAllOrders = () => {
    // Solo para admin - obtener todos los pedidos
    try {
      const allOrders = JSON.parse(localStorage.getItem('luxe-orders') || '[]');
      return allOrders;
    } catch (error) {
      console.error('Error getting all orders:', error);
      return [];
    }
  };

  const updateOrderStatus = (orderId, newStatus) => {
    try {
      const allOrders = JSON.parse(localStorage.getItem('luxe-orders') || '[]');
      const updatedOrders = allOrders.map(order => 
        order.id === orderId 
          ? { ...order, status: newStatus, updatedAt: new Date().toISOString() }
          : order
      );
      
      localStorage.setItem('luxe-orders', JSON.stringify(updatedOrders));
      loadOrders(); // Recargar pedidos
      
      return { success: true };
    } catch (error) {
      console.error('Error updating order status:', error);
      return { success: false, error: error.message };
    }
  };

  const getOrderStats = () => {
    const allOrders = getAllOrders();
    
    return {
      total: allOrders.length,
      pendientes: allOrders.filter(o => o.status === 'pendiente').length,
      enProceso: allOrders.filter(o => o.status === 'en-proceso').length,
      enviados: allOrders.filter(o => o.status === 'enviado').length,
      entregados: allOrders.filter(o => o.status === 'entregado').length,
      cancelados: allOrders.filter(o => o.status === 'cancelado').length,
      totalVentas: allOrders.reduce((sum, order) => sum + (order.total || 0), 0)
    };
  };

  const value = {
    orders,
    loading,
    createOrder,
    getOrderById,
    getAllOrders,
    updateOrderStatus,
    getOrderStats,
    loadOrders
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
