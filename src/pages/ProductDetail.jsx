import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Truck, RotateCcw, Shield, Plus, Minus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../services/productService';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  // Modelos disponibles
  const availableModels = [
    {
      id: 1,
      name: 'Modelo Clásico',
      description: 'Diseño tradicional y elegante, perfecto para ocasiones formales',
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 2,
      name: 'Modelo Sport',
      description: 'Corte deportivo y moderno, ideal para uso casual',
      sizes: ['S', 'M', 'L', 'XL']
    }
  ];
  
  // All useState hooks at the top
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  // Cargar producto específico y productos relacionados
  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const products = await getAllProducts();
        const foundProduct = products.find(p => p.id === id);
        
        if (foundProduct) {
          // Convertir formato de Firebase al formato esperado
          const formattedProduct = {
            id: foundProduct.id,
            name: foundProduct.nombre || foundProduct.name,
            price: foundProduct.precio || foundProduct.price,
            originalPrice: foundProduct.precioOriginal || foundProduct.originalPrice,
            discount: foundProduct.descuento || foundProduct.discount,
            description: foundProduct.descripcion || foundProduct.description || 'Producto de alta calidad con diseño moderno.',
            images: foundProduct.imagenURL || foundProduct.image 
              ? [foundProduct.imagenURL || foundProduct.image]
              : foundProduct.images || ['https://via.placeholder.com/600x600/e5e7eb/9ca3af?text=Sin+Imagen'],
            category: foundProduct.categoria || foundProduct.category,
            gender: foundProduct.genero || foundProduct.gender,
            rating: foundProduct.calificacion || foundProduct.rating || 4.0,
            reviews: foundProduct.numeroReseñas || foundProduct.reviews || 0,
            sizes: ['S', 'M', 'L', 'XL'],
            colors: (foundProduct.colores || foundProduct.colors || [{ nombre: 'Negro', codigo: '#000000' }]).map(color => ({
              name: color.nombre || color.name || 'Negro',
              value: color.codigo || color.value || '#000000'
            })),
            features: [
              'Material de alta calidad',
              'Diseño moderno y funcional',
              'Cómodo para uso diario',
              'Fácil cuidado y mantenimiento'
            ],
            care: [
              'Lavar a máquina con agua fría',
              'No usar blanqueador',
              'Secar a baja temperatura',
              'Planchar a temperatura media si es necesario'
            ],
            stock: foundProduct.stock || 10
          };
          
          setProduct(formattedProduct);
          
          // Obtener productos relacionados (misma categoría, excluyendo el actual)
          const related = products
            .filter(p => 
              p.id !== id && 
              (p.categoria === formattedProduct.category || p.category === formattedProduct.category)
            )
            .slice(0, 5);
          
          setRelatedProducts(related);
        } else {
          setError('Producto no encontrado');
        }
        
      } catch (error) {
        console.error('Error loading product:', error);
        setError('Error al cargar el producto');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProduct();
    }
  }, [id]);

  // Inicializar color seleccionado cuando se carga el producto
  useEffect(() => {
    if (product && product.colors && product.colors.length > 0 && !selectedColor) {
      setSelectedColor(product.colors[0]);
    }
  }, [product, selectedColor]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Por favor selecciona una talla');
      return;
    }
    
    const productData = {
      ...product,
      selectedColor: selectedColor?.name || 'Sin color',
      image: product.images[0]
    };
    
    addToCart(productData, selectedSize, quantity);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const previousImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4 text-white">Producto no encontrado</h2>
          <p className="text-gray-300 mb-6">{error || 'El producto que buscas no existe'}</p>
          <Link
            to="/products"
            className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors"
          >
            Ver todos los productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="mb-10">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-gray-900 transition-colors">Inicio</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-gray-900 transition-colors">Productos</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">{product.name}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {/* Image Gallery */}
          <div className="bg-white rounded-2xl shadow-2xl p-4 hover:shadow-3xl transition-all duration-500">
            <div className="relative group">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-[100px] object-cover rounded-xl transform transition-transform duration-500 group-hover:scale-105"
              />
              
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={previousImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-3 shadow-xl transition-all hover:scale-110"
                  >
                    <ChevronLeft className="h-6 w-6 text-gray-800" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-3 shadow-xl transition-all hover:scale-110"
                  >
                    <ChevronRight className="h-6 w-6 text-gray-800" />
                  </button>
                </>
              )}

              {product.discount && (
                <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 text-sm font-bold rounded-lg shadow-lg animate-pulse">
                  -{product.discount}% OFF
                </div>
              )}

              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:scale-110"
              >
                <Heart
                  className={`h-6 w-6 transition-all ${
                    isWishlisted ? 'text-red-500 fill-current scale-110' : 'text-gray-400'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-500">
            <h1 className="text-3xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600 ml-2">
                {product.rating} ({product.reviews} reseñas)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl">
              <div className="flex items-center space-x-3">
                <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-gray-500 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="bg-red-100 text-red-800 px-2 py-1 text-sm font-medium rounded">
                      Ahorras {formatPrice(product.originalPrice - product.price)}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Color Selection */}
            {selectedColor && (
              <div className="mb-5">
                <h3 className="text-base font-semibold text-gray-900 mb-3">
                  Color: {selectedColor.name}
                </h3>
                <div className="flex space-x-4">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-all transform hover:scale-110 ${
                        selectedColor.name === color.name
                          ? 'border-gray-900 ring-4 ring-offset-2 ring-gray-900 shadow-lg'
                          : 'border-gray-300 hover:border-gray-500'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-semibold text-gray-900">Talla</h3>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[' S ', ' M ', ' L ', ' XL '].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 px-4 text-base font-bold border-2 rounded-xl transition-all transform hover:scale-105 ${
                      selectedSize === size
                        ? 'bg-gradient-to-r from-gray-900 to-gray-800 text-white border-gray-900 shadow-lg'
                        : 'bg-white text-gray-900 border-gray-300 hover:border-gray-500 hover:shadow-md'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <h3 className="text-base font-semibold text-gray-900 mb-3">Cantidad</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border-2 border-gray-300 rounded-xl shadow-md">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-100 transition-all transform hover:scale-110"
                  >
                    <Minus className="h-5 w-5" />
                  </button>
                  <span className="px-5 py-2 text-center w-20 font-bold text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-3 hover:bg-gray-100 transition-all transform hover:scale-110"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
                <span className="text-sm text-gray-600">
                  {product.stock} disponibles
                </span>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="mb-6 space-y-2">
              <button
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-4 px-8 rounded-xl font-bold text-lg hover:bg-gray-900 transition-all duration-300 flex items-center justify-center space-x-2 shadow-2xl hover:shadow-3xl transform hover:scale-105"
              >
                <ShoppingCart className="h-6 w-6" />
                <span>
                  {product.stock === 0 ? 'Agotado' : 'Agregar al Carrito'}
                </span>
              </button>
            </div>

            {/* Features */}
            <div className="border-t-2 border-gray-200 pt-6 mb-6">
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center space-x-3 bg-blue-50 p-3 rounded-lg">
                  <div className="bg-blue-500 p-2 rounded-lg">
                    <Truck className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">Envío gratuito en compras superiores a $500</span>
                </div>
                <div className="flex items-center space-x-3 bg-green-50 p-3 rounded-lg">
                  <div className="bg-green-500 p-2 rounded-lg">
                    <RotateCcw className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">Devoluciones fáciles dentro de 30 días</span>
                </div>
                <div className="flex items-center space-x-3 bg-purple-50 p-3 rounded-lg">
                  <div className="bg-purple-500 p-2 rounded-lg">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">Compra 100% segura</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-16">
          <div className="border-b-2 border-gray-200">
            <nav className="flex space-x-8">
              {[
                { id: 'description', label: 'Descripción' },
                { id: 'features', label: 'Características' },
                { id: 'care', label: 'Cuidado' },
                { id: 'models', label: 'Modelos' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-2 border-b-4 font-bold text-base transition-all ${
                    activeTab === tab.id
                      ? 'border-gray-900 text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-400'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="py-10">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {product.description}
                </p>
              </div>
            )}

            {activeTab === 'features' && (
              <div>
                <h3 className="text-2xl font-bold mb-6 text-gray-900">Características del Producto</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-4 bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
                      <div className="w-3 h-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" />
                      <span className="text-gray-700 font-medium text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'care' && (
              <div>
                <h3 className="text-2xl font-bold mb-6 text-gray-900">Instrucciones de Cuidado</h3>
                <ul className="space-y-3">
                  {product.care.map((instruction, index) => (
                    <li key={index} className="flex items-center space-x-4 bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                      <div className="w-3 h-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full" />
                      <span className="text-gray-700 font-medium text-base">{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'models' && (
              <div>
                <h3 className="text-2xl font-bold mb-8 text-gray-900">Modelos Disponibles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200 shadow-lg">
                    <h4 className="font-bold text-gray-900 mb-3 text-lg">Modelo Principal</h4>
                    <p className="text-gray-700 text-base mb-4">{product.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <span key={size} className="bg-white px-4 py-2 rounded-lg text-sm font-semibold border-2 border-blue-300 shadow-sm">
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {availableModels.map((model) => (
                    <div key={model.id} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200 shadow-lg hover:shadow-xl transition-all">
                      <h4 className="font-bold text-gray-900 mb-3 text-lg">{model.name}</h4>
                      <p className="text-gray-700 text-base mb-4">{model.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {model.sizes.map((size) => (
                          <span key={size} className="bg-white px-4 py-2 rounded-lg text-sm font-semibold border-2 border-purple-300 shadow-sm">
                            {size}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent mb-8">Productos Relacionados</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;