// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from 'firebase/analytics';

// Tu configuración de Firebase - Configuración de prueba
const firebaseConfig = {
  apiKey: "AIzaSyBkZQj5V8QjGWpX4I8Y3J7Z6M9K2L5N8P1",
  authDomain: "tienda-de-ropa-online-b2afc.firebaseapp.com",
  projectId: "tienda-de-ropa-online-b2afc",
  storageBucket: "tienda-de-ropa-online-b2afc.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456",
  measurementId: "G-ABCDEF1234"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar servicios
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

// Analytics solo en producción
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export default app;

// Constantes para las colecciones
export const COLLECTIONS = {
  PRODUCTS: 'products',
  USERS: 'users',
  ORDERS: 'orders',
  CATEGORIES: 'categories',
  REVIEWS: 'reviews',
  CART: 'cart'
};