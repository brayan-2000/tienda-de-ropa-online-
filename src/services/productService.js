// Servicios para gestionar productos en Firebase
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
  orderBy, 
  limit,
  startAfter 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { mockProducts } from '../data/mockData';

// Colecciones de Firestore
const COLLECTIONS = {
  PRODUCTS: 'productos'  // Cambiado de 'products' a 'productos'
};

// Obtener todos los productos
export const getAllProducts = async () => {
  try {
    // Intentar obtener desde Firebase
    const productsRef = collection(db, COLLECTIONS.PRODUCTS);
    const snapshot = await getDocs(productsRef);
    
    const firebaseProducts = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    // Si no hay productos en Firebase, usar mock data
    if (firebaseProducts.length === 0) {
      console.log('No hay productos en Firebase, usando datos mock');
      return mockProducts;
    }
    
    return firebaseProducts;
  } catch (error) {
    console.error('Error getting products from Firebase, using mock data:', error);
    // Si hay error con Firebase, usar mock data
    return mockProducts;
  }
};

// Obtener productos con filtros
export const getFilteredProducts = async (filters = {}) => {
  try {
    const productsRef = collection(db, COLLECTIONS.PRODUCTS);
    let q = query(productsRef);

    // Aplicar filtros
    if (filters.category) {
      q = query(q, where('category', '==', filters.category));
    }
    
    if (filters.gender) {
      q = query(q, where('gender', 'in', [filters.gender, 'unisex']));
    }
    
    if (filters.priceMin && filters.priceMax) {
      q = query(q, where('price', '>=', filters.priceMin), where('price', '<=', filters.priceMax));
    }

    // Ordenamiento
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-low':
          q = query(q, orderBy('price', 'asc'));
          break;
        case 'price-high':
          q = query(q, orderBy('price', 'desc'));
          break;
        case 'newest':
          q = query(q, orderBy('createdAt', 'desc'));
          break;
        case 'rating':
          q = query(q, orderBy('rating', 'desc'));
          break;
        default:
          q = query(q, orderBy('featured', 'desc'));
      }
    }

    // Paginación
    if (filters.limitCount) {
      q = query(q, limit(filters.limitCount));
    }

    const snapshot = await getDocs(q);
    
    const firebaseProducts = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    // Si no hay productos en Firebase, filtrar mock data
    if (firebaseProducts.length === 0) {
      console.log('No hay productos en Firebase, filtrando datos mock');
      let filteredMockProducts = [...mockProducts];
      
      // Aplicar filtros a mock data
      if (filters.category) {
        filteredMockProducts = filteredMockProducts.filter(product => 
          product.category.toLowerCase() === filters.category.toLowerCase()
        );
      }
      
      if (filters.gender) {
        filteredMockProducts = filteredMockProducts.filter(product => 
          product.gender === filters.gender || product.gender === 'unisex'
        );
      }
      
      return filteredMockProducts.slice(0, filters.limitCount || filteredMockProducts.length);
    }
    
    return firebaseProducts;
  } catch (error) {
    console.error('Error getting filtered products from Firebase, using mock data:', error);
    // En caso de error, usar mock data filtrado
    let filteredMockProducts = [...mockProducts];
    
    if (filters.category) {
      filteredMockProducts = filteredMockProducts.filter(product => 
        product.category.toLowerCase() === filters.category.toLowerCase()
      );
    }
    
    if (filters.gender) {
      filteredMockProducts = filteredMockProducts.filter(product => 
        product.gender === filters.gender || product.gender === 'unisex'
      );
    }
    
    return filteredMockProducts.slice(0, filters.limitCount || filteredMockProducts.length);
  }
};

// Obtener un producto por ID
export const getProductById = async (productId) => {
  try {
    const productRef = doc(db, COLLECTIONS.PRODUCTS, productId);
    const productSnap = await getDoc(productRef);
    
    if (productSnap.exists()) {
      return {
        id: productSnap.id,
        ...productSnap.data()
      };
    } else {
      // Si no existe en Firebase, buscar en mock data
      const mockProduct = mockProducts.find(product => product.id.toString() === productId);
      if (mockProduct) {
        return mockProduct;
      }
      throw new Error('Product not found');
    }
  } catch (error) {
    console.error('Error getting product from Firebase, searching in mock data:', error);
    // Buscar en mock data como fallback
    const mockProduct = mockProducts.find(product => product.id.toString() === productId);
    if (mockProduct) {
      return mockProduct;
    }
    throw new Error('Product not found');
  }
};

// Obtener productos destacados
export const getFeaturedProducts = async (limitCount = 8) => {
  try {
    const productsRef = collection(db, COLLECTIONS.PRODUCTS);
    const q = query(
      productsRef, 
      where('featured', '==', true),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    
    const snapshot = await getDocs(q);
    
    const firebaseProducts = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    // Si no hay productos destacados en Firebase, usar mock data
    if (firebaseProducts.length === 0) {
      console.log('No hay productos destacados en Firebase, usando datos mock');
      const featuredMockProducts = mockProducts.filter(product => product.featured);
      return featuredMockProducts.slice(0, limitCount);
    }
    
    return firebaseProducts;
  } catch (error) {
    console.error('Error getting featured products from Firebase, using mock data:', error);
    // En caso de error, usar productos destacados mock
    const featuredMockProducts = mockProducts.filter(product => product.featured);
    return featuredMockProducts.slice(0, limitCount);
  }
};

// Obtener productos por categoría
export const getProductsByCategory = async (category, limitCount = 12) => {
  try {
    const productsRef = collection(db, COLLECTIONS.PRODUCTS);
    const q = query(
      productsRef,
      where('category', '==', category),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting products by category:', error);
    throw error;
  }
};

// Obtener productos nuevos
export const getNewArrivals = async (limitCount = 8) => {
  try {
    const productsRef = collection(db, COLLECTIONS.PRODUCTS);
    const q = query(
      productsRef,
      where('newArrival', '==', true),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting new arrivals:', error);
    throw error;
  }
};

// Buscar productos por texto
export const searchProducts = async (searchTerm) => {
  try {
    const productsRef = collection(db, COLLECTIONS.PRODUCTS);
    // Firestore no tiene búsqueda de texto completo nativa
    // Esta es una implementación básica - considera usar Algolia para búsqueda avanzada
    const snapshot = await getDocs(productsRef);
    
    const products = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // Filtrar localmente por nombre, descripción y tags
    const filteredProducts = products.filter(product => {
      const searchLower = searchTerm.toLowerCase();
      return (
        product.name.toLowerCase().includes(searchLower) ||
        product.description?.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower) ||
        product.tags?.some(tag => tag.toLowerCase().includes(searchLower))
      );
    });

    return filteredProducts;
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
};

// Agregar nuevo producto (para administradores)
export const addProduct = async (productData) => {
  try {
    const productsRef = collection(db, COLLECTIONS.PRODUCTS);
    const newProduct = {
      ...productData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const docRef = await addDoc(productsRef, newProduct);
    return {
      id: docRef.id,
      ...newProduct
    };
  } catch (error) {
    console.error('Error adding product:', error);
    throw error;
  }
};

// Actualizar producto (para administradores)
export const updateProduct = async (productId, updateData) => {
  try {
    const productRef = doc(db, COLLECTIONS.PRODUCTS, productId);
    const updatedData = {
      ...updateData,
      updatedAt: new Date()
    };
    
    await updateDoc(productRef, updatedData);
    return {
      id: productId,
      ...updatedData
    };
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
};

// Eliminar producto (para administradores)
export const deleteProduct = async (productId) => {
  try {
    const productRef = doc(db, COLLECTIONS.PRODUCTS, productId);
    await deleteDoc(productRef);
    return productId;
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
};

// Actualizar stock de producto
export const updateProductStock = async (productId, newStock) => {
  try {
    const productRef = doc(db, COLLECTIONS.PRODUCTS, productId);
    await updateDoc(productRef, {
      stock: newStock,
      updatedAt: new Date()
    });
    return true;
  } catch (error) {
    console.error('Error updating product stock:', error);
    throw error;
  }
};