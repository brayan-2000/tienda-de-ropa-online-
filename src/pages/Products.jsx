import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, Grid, List } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { getAllProducts } from '../services/productService';

const Products = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Estados para filtros y vista
  const [filters, setFilters] = useState({
    category: '',
    gender: '',
    priceRange: '',
    size: '',
    sort: 'featured'
  });
  
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Cargar productos desde Firebase
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Cargar directamente desde Firebase
        console.log('🔥 Cargando productos desde Firebase...');
        const productsData = await getAllProducts();
        console.log('📦 Productos encontrados:', productsData.length);
        console.log('🛍️ Productos:', productsData);
        
        if (productsData.length > 0) {
          console.log('✅ Usando productos de Firebase');
          setProducts(productsData);
        } else {
          console.log('⚠️ No se encontraron productos, usando ejemplos');
          const mockProducts = [
            {
              id: 'mock-1',
              nombre: 'Polera Negra',
              precio: 20.00,
              imagenURL: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
              categoria: 'Poleras',
              genero: 'unisex',
              tallas: ['XS', 'S', 'M', 'L', 'XL'],
              colores: [{ nombre: 'Negro', codigo: '#000000' }],
              descripcion: 'Polera básica negra de alta calidad, cómoda y versátil',
              calificacion: 4.5,
              numeroReseñas: 23
            },
            {
              id: 'mock-2',
              nombre: 'Polera Blanca',
              precio: 18.00,
              imagenURL: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400',
              categoria: 'Poleras',
              genero: 'unisex',
              tallas: ['XS', 'S', 'M', 'L', 'XL'],
              colores: [{ nombre: 'Blanco', codigo: '#FFFFFF' }],
              descripcion: 'Polera blanca clásica, perfecta para cualquier ocasión',
              calificacion: 4.3,
              numeroReseñas: 45
            },
            {
              id: 'mock-3',
              nombre: 'Polera Verde',
              precio: 21.00,
              imagenURL: 'https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=400',
              categoria: 'Poleras',
              genero: 'unisex',
              tallas: ['XS', 'S', 'M', 'L', 'XL'],
              colores: [{ nombre: 'Verde', codigo: '#22c55e' }],
              descripcion: 'Polera verde vibrante, ideal para un look fresco y moderno',
              calificacion: 4.7,
              numeroReseñas: 67
            },
            {
              id: 'mock-4',
              nombre: 'Polera Celeste',
              precio: 20.00,
              imagenURL: 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400',
              categoria: 'Poleras',
              genero: 'unisex',
              tallas: ['XS', 'S', 'M', 'L', 'XL'],
              colores: [{ nombre: 'Celeste', codigo: '#87ceeb' }],
              descripcion: 'Polera celeste suave, perfecta para días relajados',
              calificacion: 4.4,
              numeroReseñas: 34
            }
          ];
          setProducts(mockProducts);
        }
      } catch (err) {
        console.error('❌ Error cargando productos:', err);
        console.error('Código de error:', err.code);
        console.error('Mensaje:', err.message);
        setError('Error Firebase: ' + err.message);
        
        // En caso de error, mostrar productos de ejemplo
        const fallbackProducts = [
          {
            id: 'fallback-1',
            nombre: 'Producto de Prueba',
            precio: 99.99,
            imagenURL: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
            categoria: 'Test',
            descripcion: 'Producto de prueba mientras se configura Firebase'
          }
        ];
        setProducts(fallbackProducts);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Filter and sort logic
  const filteredProducts = products.filter(product => {
    // Filtro de búsqueda
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesName = product.name?.toLowerCase().includes(query);
      const matchesCategory = product.category?.toLowerCase().includes(query);
      const matchesDescription = product.description?.toLowerCase().includes(query);
      if (!matchesName && !matchesCategory && !matchesDescription) return false;
    }
    
    if (filters.category && product.category !== filters.category) return false;
    if (filters.gender && product.gender !== filters.gender) return false;
    if (filters.size && !product.sizes.includes(filters.size)) return false;
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      if (product.price < min || product.price > max) return false;
    }
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (filters.sort) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'newest':
        return b.id - a.id; // Assuming higher ID = newer
      default:
        return 0; // featured
    }
  });

  const categories = [...new Set(products.map(p => p.category))];
  const genders = [...new Set(products.map(p => p.gender))];
  const allSizes = [...new Set(products.flatMap(p => p.sizes))];

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType] === value ? '' : value
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      gender: '',
      priceRange: '',
      size: '',
      sort: 'featured'
    });
  };

  const activeFiltersCount = Object.values(filters).filter(v => v && v !== 'featured').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-600 to-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-4">
            {searchQuery ? `Resultados para: "${searchQuery}"` : 'Todos los Productos'}
          </h1>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <p className="text-gray-200">
              Mostrando {sortedProducts.length} de {products.length} productos
            </p>
            
            {/* View Controls */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              >
                <Filter className="h-4 w-4" />
                <span>Filtros</span>
                {activeFiltersCount > 0 && (
                  <span className="bg-gray-700 text-white text-xs rounded-full px-2 py-1">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
              
              <div className="flex border border-gray-300 rounded-md overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-gray-900 text-white' : 'bg-white text-gray-700'} hover:bg-gray-800 hover:text-white transition-colors`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'bg-white text-gray-700'} hover:bg-gray-800 hover:text-white transition-colors`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Filtros</h3>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-gray-600 hover:text-gray-700"
                  >
                    Limpiar todos
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {/* Sort */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ordenar por
                  </label>
                  <select
                    value={filters.sort}
                    onChange={(e) => handleFilterChange('sort', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="featured">Destacados</option>
                    <option value="newest">Más nuevos</option>
                    <option value="price-low">Precio: Menor a mayor</option>
                    <option value="price-high">Precio: Mayor a menor</option>
                    <option value="rating">Mejor valorados</option>
                  </select>
                </div>

                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Categoría
                  </label>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {categories.length > 0 ? (
                      categories.map(category => (
                        <label key={category} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded">
                          <input
                            type="checkbox"
                            checked={filters.category === category}
                            onChange={() => handleFilterChange('category', category)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm text-gray-700">{category}</span>
                        </label>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400">No hay categorías disponibles</p>
                    )}
                  </div>
                </div>

                {/* Gender Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Género
                  </label>
                  <div className="space-y-2">
                    {genders.length > 0 ? (
                      genders.map(gender => (
                        <label key={gender} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded">
                          <input
                            type="checkbox"
                            checked={filters.gender === gender}
                            onChange={() => handleFilterChange('gender', gender)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm text-gray-700 capitalize">
                            {gender === 'mujer' ? 'Mujer' : gender === 'hombre' ? 'Hombre' : 'Unisex'}
                          </span>
                        </label>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400">No hay géneros disponibles</p>
                    )}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rango de Precio
                  </label>
                  <div className="space-y-2">
                    {[
                      { label: 'Menos de $20', value: '0-19' },
                      { label: '$20 - $40', value: '20-40' },
                      { label: '$40 - $60', value: '40-60' },
                      { label: 'Más de $60', value: '60-9999' }
                    ].map(range => (
                      <label key={range.value} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded">
                        <input
                          type="checkbox"
                          checked={filters.priceRange === range.value}
                          onChange={() => handleFilterChange('priceRange', range.value)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">{range.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Size Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Talla
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {allSizes.map(size => (
                      <button
                        key={size}
                        onClick={() => handleFilterChange('size', size)}
                        className={`px-3 py-2 text-sm border rounded-md transition-colors ${
                          filters.size === size
                            ? 'bg-gray-700 text-white border-gray-700'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="flex justify-center py-12">
                <LoadingSpinner size="large" />
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-500 mb-4">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="text-gray-600 hover:text-gray-700 font-medium"
                >
                  Intentar de nuevo
                </button>
              </div>
            ) : sortedProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">No se encontraron productos con los filtros seleccionados.</p>
                <button
                  onClick={clearFilters}
                  className="text-gray-600 hover:text-gray-700 font-medium"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                  : 'grid-cols-1'
              }`}>
                {sortedProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;