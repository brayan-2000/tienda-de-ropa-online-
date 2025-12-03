// Servicios de autenticación con Firebase
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

// Colecciones de Firestore
const COLLECTIONS = {
  USERS: 'usuarios'  // Cambiado para consistencia
};

// Provider para Google Auth
const googleProvider = new GoogleAuthProvider();

// Registro de usuario
export const registerUser = async (email, password, userData) => {
  try {
    // Crear usuario en Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Actualizar perfil con nombre
    await updateProfile(user, {
      displayName: userData.name
    });

    // Crear documento de usuario en Firestore
    const userDocData = {
      uid: user.uid,
      name: userData.name,
      email: user.email,
      avatar: userData.avatar || null,
      phone: userData.phone || '',
      address: userData.address || {},
      preferences: {
        newsletter: userData.newsletter || false,
        notifications: true
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };

    await setDoc(doc(db, COLLECTIONS.USERS, user.uid), userDocData);

    return {
      user: {
        uid: user.uid,
        email: user.email,
        name: userData.name,
        avatar: user.photoURL
      },
      userData: userDocData
    };
  } catch (error) {
    console.error('Error registering user:', error);
    throw error;
  }
};

// Inicio de sesión con email y contraseña
export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Obtener datos adicionales del usuario desde Firestore
    const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, user.uid));
    const userData = userDoc.exists() ? userDoc.data() : {};

    return {
      user: {
        uid: user.uid,
        email: user.email,
        name: user.displayName || userData.name || '',
        avatar: user.photoURL || userData.avatar || null
      },
      userData
    };
  } catch (error) {
    console.error('Error logging in user:', error);
    throw error;
  }
};

// Inicio de sesión con Google
export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Verificar si el usuario ya existe en Firestore
    const userDocRef = doc(db, COLLECTIONS.USERS, user.uid);
    const userDoc = await getDoc(userDocRef);

    let userData;

    if (!userDoc.exists()) {
      // Crear nuevo usuario en Firestore
      userData = {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        avatar: user.photoURL,
        phone: '',
        address: {},
        preferences: {
          newsletter: false,
          notifications: true
        },
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await setDoc(userDocRef, userData);
    } else {
      userData = userDoc.data();
      
      // Actualizar última conexión
      await updateDoc(userDocRef, {
        lastLoginAt: new Date(),
        updatedAt: new Date()
      });
    }

    return {
      user: {
        uid: user.uid,
        email: user.email,
        name: user.displayName,
        avatar: user.photoURL
      },
      userData
    };
  } catch (error) {
    console.error('Error logging in with Google:', error);
    throw error;
  }
};

// Cerrar sesión
export const logoutUser = async () => {
  try {
    await signOut(auth);
    return true;
  } catch (error) {
    console.error('Error logging out:', error);
    throw error;
  }
};

// Restablecer contraseña
export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return true;
  } catch (error) {
    console.error('Error sending password reset email:', error);
    throw error;
  }
};

// Actualizar perfil de usuario
export const updateUserProfile = async (userId, updateData) => {
  try {
    const userDocRef = doc(db, COLLECTIONS.USERS, userId);
    
    // Actualizar en Firestore
    const updatedData = {
      ...updateData,
      updatedAt: new Date()
    };
    
    await updateDoc(userDocRef, updatedData);

    // Si se actualiza el nombre, también actualizar en Firebase Auth
    if (updateData.name && auth.currentUser) {
      await updateProfile(auth.currentUser, {
        displayName: updateData.name
      });
    }

    return updatedData;
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

// Obtener datos del usuario
export const getUserData = async (userId) => {
  try {
    const userDocRef = doc(db, COLLECTIONS.USERS, userId);
    const userDoc = await getDoc(userDocRef);
    
    if (userDoc.exists()) {
      return userDoc.data();
    } else {
      throw new Error('User not found');
    }
  } catch (error) {
    console.error('Error getting user data:', error);
    throw error;
  }
};

// Escuchar cambios de autenticación
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// Verificar si el usuario está autenticado
export const getCurrentUser = () => {
  return auth.currentUser;
};

// Actualizar dirección del usuario
export const updateUserAddress = async (userId, addressData) => {
  try {
    const userDocRef = doc(db, COLLECTIONS.USERS, userId);
    
    await updateDoc(userDocRef, {
      address: addressData,
      updatedAt: new Date()
    });

    return addressData;
  } catch (error) {
    console.error('Error updating user address:', error);
    throw error;
  }
};

// Actualizar preferencias del usuario
export const updateUserPreferences = async (userId, preferences) => {
  try {
    const userDocRef = doc(db, COLLECTIONS.USERS, userId);
    
    await updateDoc(userDocRef, {
      preferences: {
        ...preferences,
        updatedAt: new Date()
      },
      updatedAt: new Date()
    });

    return preferences;
  } catch (error) {
    console.error('Error updating user preferences:', error);
    throw error;
  }
};