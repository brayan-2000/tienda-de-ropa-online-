// Utility functions for the clothing store

// Format currency to Mexican Peso
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(amount);
};

// Calculate discount percentage
export const calculateDiscountPercentage = (originalPrice, salePrice) => {
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
};

// Debounce function for search inputs
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Generate slug from product name
export const generateSlug = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Calculate total cart value including tax
export const calculateCartTotals = (items, taxRate = 0.16) => {
  const subtotal = items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
  
  const tax = subtotal * taxRate;
  const total = subtotal + tax;
  
  return {
    subtotal: Math.round(subtotal * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    total: Math.round(total * 100) / 100
  };
};

// Check if product is on sale
export const isOnSale = (product) => {
  return product.originalPrice && product.originalPrice > product.price;
};

// Get available sizes for a product category
export const getSizesByCategory = (category) => {
  const sizeMap = {
    'Vestidos': ['XS', 'S', 'M', 'L', 'XL'],
    'Camisas': ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    'Pantalones': ['26', '28', '30', '32', '34', '36'],
    'Zapatos': ['35', '36', '37', '38', '39', '40', '41', '42', '43'],
    'Accesorios': ['Único'],
    'default': ['XS', 'S', 'M', 'L', 'XL']
  };
  
  return sizeMap[category] || sizeMap.default;
};

// Format date for display
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date));
};

// Truncate text with ellipsis
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength).trim() + '...';
};

// Generate random product ID
export const generateProductId = () => {
  return Math.random().toString(36).substr(2, 9);
};

// Local storage helpers
export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },
  
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  }
};

// Image optimization helpers
export const getOptimizedImageUrl = (url, width = 400, height = 400) => {
  // For Unsplash images, we can add parameters for optimization
  if (url.includes('unsplash.com')) {
    return `${url}?w=${width}&h=${height}&fit=crop&crop=center&q=80`;
  }
  return url;
};

// Color contrast calculation for accessibility
export const getContrastColor = (hexColor) => {
  // Remove # if present
  const hex = hexColor.replace('#', '');
  
  // Convert to RGB
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  return luminance > 0.5 ? '#000000' : '#ffffff';
};