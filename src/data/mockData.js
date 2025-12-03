// Mock product data for the clothing store
export const mockProducts = [
  {
    id: 1,
    name: "Polera Negra Premium",
    price: 899,
    originalPrice: 1299,
    discount: 31,
    description: "Polera negra de alta calidad, perfecta para cualquier ocasión. Estilo y comodidad en una sola prenda.",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
      "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=600"
    ],
    category: "Poleras",
    gender: "mujer",
    brand: "Luxe Line",
    rating: 4.5,
    reviews: 123,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro', value: '#000000' },
      { name: 'Blanco', value: '#FFFFFF' },
      { name: 'Rosa', value: '#FF69B4' }
    ],
    stock: 15,
    featured: true,
    newArrival: false,
    tags: ['elegante', 'verano', 'ocasión especial']
  },
  {
    id: 2,
    name: "Polo Casual Premium",
    price: 599,
    description: "Polo casual de alta calidad perfecto para el día a día con un toque sofisticado.",
    images: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
      "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=600"
    ],
    category: "Polos",
    gender: "unisex",
    brand: "Luxe Line",
    rating: 4.8,
    reviews: 87,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blanco', value: '#FFFFFF' },
      { name: 'Negro', value: '#000000' },
      { name: 'Azul', value: '#4169E1' }
    ],
    stock: 25,
    featured: true,
    newArrival: true,
    tags: ['casual', 'premium', 'versátil']
  },
  {
    id: 3,
    name: "Short Deportivo",
    price: 799,
    description: "Short deportivo de alta calidad, perfecto para entrenar o para un look casual cómodo.",
    images: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600"
    ],
    category: "Shorts",
    gender: "mujer",
    brand: "Luxe Line",
    rating: 4.3,
    reviews: 156,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Azul Oscuro', value: '#4169E1' },
      { name: 'Negro', value: '#000000' },
      { name: 'Gris', value: '#696969' }
    ],
    stock: 30,
    featured: false,
    newArrival: false,
    tags: ['jeans', 'skinny', 'cómodo']
  },
  {
    id: 4,
    name: "Polera Blanca Clásica",
    price: 1299,
    description: "Polera blanca clásica de alta calidad, perfecta para cualquier ocasión.",
    images: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600"
    ],
    category: "Poleras",
    gender: "mujer",
    brand: "Luxe Line",
    rating: 4.7,
    reviews: 92,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro', value: '#000000' },
      { name: 'Gris', value: '#696969' },
      { name: 'Marino', value: '#000080' }
    ],
    stock: 12,
    featured: true,
    newArrival: false,
    tags: ['profesional', 'elegante', 'blazer']
  },
  {
    id: 5,
    name: "Polo Verde Vibrante",
    price: 999,
    description: "Polo verde de alta calidad con un color vibrante, perfecto para destacar.",
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=600",
      "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=600",
      "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=600"
    ],
    category: "Polos",
    gender: "hombre",
    brand: "Luxe Line",
    rating: 4.6,
    reviews: 78,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Beige', value: '#F5F5DC' },
      { name: 'Negro', value: '#000000' },
      { name: 'Gris', value: '#696969' }
    ],
    stock: 18,
    featured: false,
    newArrival: true,
    tags: ['lana', 'merino', 'invierno']
  },
  {
    id: 6,
    name: "Short Casual Celeste",
    price: 649,
    originalPrice: 899,
    discount: 28,
    description: "Short casual en color celeste, perfecto para días cálidos y looks relajados.",
    images: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600",
      "https://images.unsplash.com/photo-1473691955023-da1c49c95c78?w=600"
    ],
    category: "Shorts",
    gender: "mujer",
    brand: "Luxe Line",
    rating: 4.4,
    reviews: 67,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro', value: '#000000' },
      { name: 'Beige', value: '#F5F5DC' },
      { name: 'Rosa', value: '#FF69B4' }
    ],
    stock: 22,
    featured: false,
    newArrival: false,
    tags: ['falda', 'plisada', 'elegante']
  },
  {
    id: 7,
    name: "Polera Gris Moderna",
    price: 1899,
    description: "Polera gris de diseño moderno con calidad excepcional.",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600",
      "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600"
    ],
    category: "Poleras",
    gender: "unisex",
    brand: "Luxe Line Premium",
    rating: 4.9,
    reviews: 145,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro', value: '#000000' },
      { name: 'Marrón', value: '#8B4513' }
    ],
    stock: 8,
    featured: true,
    newArrival: true,
    tags: ['cuero', 'premium', 'atemporal']
  },
  {
    id: 8,
    name: "Polo Azul Marino",
    price: 1399,
    description: "Polo azul marino clásico, perfecto para looks elegantes y casuales.",
    images: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600"
    ],
    category: "Polos",
    gender: "hombre",
    brand: "Luxe Line Leather",
    rating: 4.8,
    reviews: 89,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro', value: '#000000' },
      { name: 'Marrón', value: '#8B4513' }
    ],
    stock: 16,
    featured: false,
    newArrival: false,
    tags: ['oxford', 'cuero', 'formal']
  }
];

// Mock categories data
export const mockCategories = [
  {
    id: 'vestidos',
    name: 'Vestidos',
    slug: 'vestidos',
    description: 'Elegantes vestidos para toda ocasión',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600',
    gender: 'mujer',
    productCount: 45
  },
  {
    id: 'camisas',
    name: 'Camisas',
    slug: 'camisas',
    description: 'Camisas casual y formal',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600',
    gender: 'unisex',
    productCount: 67
  },
  {
    id: 'pantalones',
    name: 'Pantalones',
    slug: 'pantalones',
    description: 'Pantalones para todos los estilos',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600',
    gender: 'unisex',
    productCount: 89
  },
  {
    id: 'zapatos',
    name: 'Zapatos',
    slug: 'zapatos',
    description: 'Calzado de alta calidad',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600',
    gender: 'unisex',
    productCount: 123
  },
  {
    id: 'accesorios',
    name: 'Accesorios',
    slug: 'accesorios',
    description: 'Complementa tu look',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
    gender: 'unisex',
    productCount: 34
  }
];

// Mock user reviews
export const mockReviews = [
  {
    id: 1,
    productId: 1,
    userName: "María González",
    userAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100",
    rating: 5,
    title: "Excelente calidad",
    comment: "El vestido es hermoso y la calidad es excepcional. Me queda perfecto y recibí muchos cumplidos.",
    date: "2024-11-15",
    verified: true
  },
  {
    id: 2,
    productId: 1,
    userName: "Ana Ruiz",
    userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    rating: 4,
    title: "Muy bonito",
    comment: "Me encanta el diseño, aunque me hubiera gustado que fuera un poco más largo.",
    date: "2024-11-10",
    verified: true
  }
];

// Mock brands
export const mockBrands = [
  {
    id: 'luxe-line',
    name: 'Luxe Line',
    logo: '/logos/luxe-line.png',
    description: 'Elegancia y sofisticación en cada pieza'
  },
  {
    id: 'luxe-line-premium',
    name: 'Luxe Line Premium',
    logo: '/logos/luxe-line-premium.png',
    description: 'La máxima expresión del lujo'
  }
];

// Helper function to get products by category
export const getProductsByCategory = (category) => {
  return mockProducts.filter(product => 
    product.category.toLowerCase() === category.toLowerCase()
  );
};

// Helper function to get products by gender
export const getProductsByGender = (gender) => {
  return mockProducts.filter(product => 
    product.gender === gender || product.gender === 'unisex'
  );
};

// Helper function to get featured products
export const getFeaturedProducts = () => {
  return mockProducts.filter(product => product.featured);
};

// Helper function to get new arrivals
export const getNewArrivals = () => {
  return mockProducts.filter(product => product.newArrival);
};