import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useAuth } from './AuthContext';
import {
  getUserCart,
  addToCart as addToCartService,
  updateCartItemQuantity as updateQuantityService,
  removeFromCart as removeFromCartService,
  clearCart as clearCartService,
  syncCartWithFirebase,
  getCartTotal as getCartTotalUtil,
  getCartItemsCount as getCartItemsCountUtil
} from '../services/cartService';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CART':
      return {
        ...state,
        items: action.payload.items || [],
        cartId: action.payload.id
      };
      
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
      
    case 'ADD_TO_CART': {
      const existingItem = state.items.find(item => 
        item.productId === action.payload.productId && item.size === action.payload.size
      );
      
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.productId === action.payload.productId && item.size === action.payload.size
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          )
        };
      }
      
      return {
        ...state,
        items: [...state.items, action.payload]
      };
    }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => 
          !(item.productId === action.payload.productId && item.size === action.payload.size)
        )
      };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.productId === action.payload.productId && item.size === action.payload.size
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };

    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      };

    default:
      return state;
  }
};

export const CartProvider = ({ children, setIsCartOpen }) => {
  const { user, isAuthenticated } = useAuth();
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    cartId: null,
    loading: false
  });

  // Cargar carrito cuando el usuario se autentica
  useEffect(() => {
    const loadCart = async () => {
      if (isAuthenticated && user?.uid) {
        try {
          dispatch({ type: 'SET_LOADING', payload: true });
          
          // Obtener carrito local si existe
          const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
          
          if (localCart.length > 0) {
            // Sincronizar carrito local con Firebase
            const syncedCart = await syncCartWithFirebase(user.uid, localCart);
            dispatch({ type: 'SET_CART', payload: syncedCart });
            // Limpiar carrito local después de sincronizar
            localStorage.removeItem('cart');
          } else {
            // Solo obtener carrito de Firebase
            const userCart = await getUserCart(user.uid);
            dispatch({ type: 'SET_CART', payload: userCart });
          }
        } catch (error) {
          console.error('Error loading cart:', error);
        } finally {
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      } else {
        // Usuario no autenticado, cargar carrito local
        const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
        dispatch({ 
          type: 'SET_CART', 
          payload: { items: localCart, id: null } 
        });
      }
    };

    loadCart();
  }, [isAuthenticated, user?.uid]);

  const addToCart = async (product, size, quantity = 1) => {
    try {
      if (isAuthenticated && user?.uid) {
        // Usuario autenticado: usar Firebase
        dispatch({ type: 'SET_LOADING', payload: true });
        const updatedCart = await addToCartService(user.uid, product, size, quantity);
        dispatch({ type: 'SET_CART', payload: updatedCart });
      } else {
        // Usuario no autenticado: usar localStorage
        const cartItem = {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image || product.images?.[0],
          size,
          quantity,
          selectedColor: product.selectedColor || product.colors?.[0]?.name
        };
        
        dispatch({ type: 'ADD_TO_CART', payload: cartItem });
        
        // Actualizar localStorage
        const currentLocalCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItemIndex = currentLocalCart.findIndex(
          item => item.productId === product.id && item.size === size
        );
        
        if (existingItemIndex !== -1) {
          currentLocalCart[existingItemIndex].quantity += quantity;
        } else {
          currentLocalCart.push(cartItem);
        }
        
        localStorage.setItem('cart', JSON.stringify(currentLocalCart));
      }
      
      // Abrir el carrito automáticamente después de agregar el producto
      if (setIsCartOpen) {
        setIsCartOpen(true);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const removeFromCart = async (productId, size) => {
    try {
      if (isAuthenticated && user?.uid) {
        // Usuario autenticado: usar Firebase
        dispatch({ type: 'SET_LOADING', payload: true });
        const updatedCart = await removeFromCartService(user.uid, productId, size);
        dispatch({ type: 'SET_CART', payload: updatedCart });
      } else {
        // Usuario no autenticado: usar localStorage
        dispatch({ type: 'REMOVE_FROM_CART', payload: { productId, size } });
        
        const currentLocalCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const updatedLocalCart = currentLocalCart.filter(
          item => !(item.productId === productId && item.size === size)
        );
        localStorage.setItem('cart', JSON.stringify(updatedLocalCart));
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const updateQuantity = async (productId, size, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(productId, size);
      return;
    }

    try {
      if (isAuthenticated && user?.uid) {
        // Usuario autenticado: usar Firebase
        dispatch({ type: 'SET_LOADING', payload: true });
        const updatedCart = await updateQuantityService(user.uid, productId, size, quantity);
        dispatch({ type: 'SET_CART', payload: updatedCart });
      } else {
        // Usuario no autenticado: usar localStorage
        dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, size, quantity } });
        
        const currentLocalCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const updatedLocalCart = currentLocalCart.map(item =>
          item.productId === productId && item.size === size
            ? { ...item, quantity }
            : item
        );
        localStorage.setItem('cart', JSON.stringify(updatedLocalCart));
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const clearCart = async () => {
    try {
      if (isAuthenticated && user?.uid) {
        // Usuario autenticado: limpiar en Firebase
        dispatch({ type: 'SET_LOADING', payload: true });
        await clearCartService(user.uid);
        dispatch({ type: 'CLEAR_CART' });
      } else {
        // Usuario no autenticado: limpiar localStorage
        dispatch({ type: 'CLEAR_CART' });
        localStorage.removeItem('cart');
      }
    } catch (error) {
      console.error('Error clearing cart:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const getCartTotal = () => {
    return getCartTotalUtil(state.items);
  };

  const getCartItemsCount = () => {
    return getCartItemsCountUtil(state.items);
  };

  const value = {
    items: state.items,
    loading: state.loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};