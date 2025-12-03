// Servicios para gestionar carritos en Firebase
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  orderBy
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Colecciones de Firestore
const COLLECTIONS = {
  CARTS: 'carritos'  // Cambiado para consistencia con 'productos'
};

// Obtener carrito del usuario
export const getUserCart = async (userId) => {
  try {
    const cartRef = collection(db, COLLECTIONS.CART);
    const q = query(cartRef, where('userId', '==', userId));
    const snapshot = await getDocs(q);
    
    if (!snapshot.empty) {
      const cartDoc = snapshot.docs[0];
      return {
        id: cartDoc.id,
        ...cartDoc.data()
      };
    } else {
      // Crear carrito nuevo si no existe
      const newCart = {
        userId,
        items: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      const docRef = await addDoc(cartRef, newCart);
      return {
        id: docRef.id,
        ...newCart
      };
    }
  } catch (error) {
    console.error('Error getting user cart:', error);
    throw error;
  }
};

// Agregar item al carrito
export const addToCart = async (userId, productData, size, quantity = 1) => {
  try {
    const cart = await getUserCart(userId);
    const existingItemIndex = cart.items.findIndex(
      item => item.productId === productData.id && item.size === size
    );

    let updatedItems = [...cart.items];

    if (existingItemIndex !== -1) {
      // Actualizar cantidad si el item ya existe
      updatedItems[existingItemIndex].quantity += quantity;
    } else {
      // Agregar nuevo item
      const newItem = {
        productId: productData.id,
        name: productData.name,
        price: productData.price,
        image: productData.images ? productData.images[0] : productData.image,
        size,
        quantity,
        selectedColor: productData.selectedColor || productData.colors?.[0]?.name,
        addedAt: new Date()
      };
      updatedItems.push(newItem);
    }

    // Actualizar carrito en Firebase
    const cartRef = doc(db, COLLECTIONS.CART, cart.id);
    await updateDoc(cartRef, {
      items: updatedItems,
      updatedAt: new Date()
    });

    return {
      ...cart,
      items: updatedItems
    };
  } catch (error) {
    console.error('Error adding to cart:', error);
    throw error;
  }
};

// Actualizar cantidad de item en carrito
export const updateCartItemQuantity = async (userId, productId, size, quantity) => {
  try {
    const cart = await getUserCart(userId);
    let updatedItems = [...cart.items];

    if (quantity <= 0) {
      // Remover item si quantity es 0 o menor
      updatedItems = updatedItems.filter(
        item => !(item.productId === productId && item.size === size)
      );
    } else {
      // Actualizar cantidad
      const itemIndex = updatedItems.findIndex(
        item => item.productId === productId && item.size === size
      );
      
      if (itemIndex !== -1) {
        updatedItems[itemIndex].quantity = quantity;
        updatedItems[itemIndex].updatedAt = new Date();
      }
    }

    // Actualizar carrito en Firebase
    const cartRef = doc(db, COLLECTIONS.CART, cart.id);
    await updateDoc(cartRef, {
      items: updatedItems,
      updatedAt: new Date()
    });

    return {
      ...cart,
      items: updatedItems
    };
  } catch (error) {
    console.error('Error updating cart item quantity:', error);
    throw error;
  }
};

// Remover item del carrito
export const removeFromCart = async (userId, productId, size) => {
  try {
    const cart = await getUserCart(userId);
    const updatedItems = cart.items.filter(
      item => !(item.productId === productId && item.size === size)
    );

    // Actualizar carrito en Firebase
    const cartRef = doc(db, COLLECTIONS.CART, cart.id);
    await updateDoc(cartRef, {
      items: updatedItems,
      updatedAt: new Date()
    });

    return {
      ...cart,
      items: updatedItems
    };
  } catch (error) {
    console.error('Error removing from cart:', error);
    throw error;
  }
};

// Limpiar carrito
export const clearCart = async (userId) => {
  try {
    const cart = await getUserCart(userId);
    
    // Actualizar carrito en Firebase
    const cartRef = doc(db, COLLECTIONS.CART, cart.id);
    await updateDoc(cartRef, {
      items: [],
      updatedAt: new Date()
    });

    return {
      ...cart,
      items: []
    };
  } catch (error) {
    console.error('Error clearing cart:', error);
    throw error;
  }
};

// Sincronizar carrito local con Firebase
export const syncCartWithFirebase = async (userId, localCartItems) => {
  try {
    const cart = await getUserCart(userId);
    
    // Combinar items del carrito local con el de Firebase
    const combinedItems = [...cart.items];
    
    localCartItems.forEach(localItem => {
      const existingIndex = combinedItems.findIndex(
        item => item.productId === localItem.id && item.size === localItem.size
      );
      
      if (existingIndex !== -1) {
        // Sumar cantidades si el item ya existe
        combinedItems[existingIndex].quantity += localItem.quantity;
      } else {
        // Agregar nuevo item del carrito local
        combinedItems.push({
          productId: localItem.id,
          name: localItem.name,
          price: localItem.price,
          image: localItem.image,
          size: localItem.size,
          quantity: localItem.quantity,
          selectedColor: localItem.selectedColor,
          addedAt: new Date()
        });
      }
    });

    // Actualizar carrito en Firebase
    const cartRef = doc(db, COLLECTIONS.CART, cart.id);
    await updateDoc(cartRef, {
      items: combinedItems,
      updatedAt: new Date()
    });

    return {
      ...cart,
      items: combinedItems
    };
  } catch (error) {
    console.error('Error syncing cart with Firebase:', error);
    throw error;
  }
};

// Obtener total del carrito
export const getCartTotal = (cartItems) => {
  return cartItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
};

// Obtener cantidad total de items en carrito
export const getCartItemsCount = (cartItems) => {
  return cartItems.reduce((count, item) => count + item.quantity, 0);
};

// Validar stock de items en carrito
export const validateCartStock = async (cartItems) => {
  try {
    const validationResults = [];
    
    for (const item of cartItems) {
      const productRef = doc(db, COLLECTIONS.PRODUCTS, item.productId);
      const productSnap = await getDoc(productRef);
      
      if (productSnap.exists()) {
        const productData = productSnap.data();
        const isInStock = productData.stock >= item.quantity;
        
        validationResults.push({
          productId: item.productId,
          size: item.size,
          requestedQuantity: item.quantity,
          availableStock: productData.stock,
          isInStock,
          productName: item.name
        });
      } else {
        validationResults.push({
          productId: item.productId,
          size: item.size,
          requestedQuantity: item.quantity,
          availableStock: 0,
          isInStock: false,
          productName: item.name,
          productNotFound: true
        });
      }
    }
    
    return validationResults;
  } catch (error) {
    console.error('Error validating cart stock:', error);
    throw error;
  }
};