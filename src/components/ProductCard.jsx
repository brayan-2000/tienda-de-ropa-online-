import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = React.useState(false);
  const [imageError, setImageError] = React.useState(false);
  
  // Compatibilidad con diferentes estructuras de datos
  const productName = product.nombre || product.name;
  const productImage = product.imagenURL || product.image;
  const productPrice = product.precio || product.price;
  const productSizes = product.tallas || product.sizes || ['M'];
  const productDiscount = product.descuento || product.discount;
  const productRating = product.calificacion || product.rating;
  const productReviews = product.numeroReseñas || product.reviews;
  
  const [selectedSize, setSelectedSize] = React.useState(productSizes[0]);

  // Imagen placeholder genérica cuando no hay imagen en Firebase
  const getPlaceholderImage = () => {
    return 'https://via.placeholder.com/400x400/e5e7eb/9ca3af?text=Sin+Imagen';
  };

  // Determinar qué imagen mostrar
  const finalImage = productImage || getPlaceholderImage();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Crear objeto compatible con el sistema de carrito
    const productForCart = {
      id: product.id,
      name: productName,
      price: productPrice,
      image: productImage,
      sizes: productSizes
    };
    addToCart(productForCart, selectedSize, 1);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };

  return (
    <div className="group relative bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:scale-105">
      <Link to={`/product/${product.id}`} className="block">
        {/* Product Image */}
        <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-300 relative">
          <img
            src={finalImage}
            alt={productName}
            className="h-48 w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
            onLoad={() => setImageError(false)}
            onError={() => {
              console.log(`Error cargando imagen para ${productName}:`, finalImage);
              setImageError(true);
            }}
            key={finalImage} // Force re-render when image URL changes
          />
          
          {/* Discount Badge */}
          {productDiscount && (
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs font-semibold rounded">
              -{productDiscount}%
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors duration-200"
          >
            <Heart
              className={`h-4 w-4 transition-colors duration-200 ${
                isWishlisted ? 'text-red-500 fill-current' : 'text-gray-400'
              }`}
            />
          </button>

          {/* Quick Add to Cart - appears on hover */}
          <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center space-x-2 mb-2">
              {productSizes && (
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="text-xs border border-gray-300 rounded px-2 py-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  {productSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              className="w-full bg-black text-white py-2 px-4 text-sm font-medium rounded hover:bg-gray-800 transition-all duration-300 shadow-md flex items-center justify-center space-x-2"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Agregar al Carrito</span>
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
                {productName}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">{product.categoria || product.category}</p>
            </div>
          </div>

          {/* Rating */}
          {productRating && (
            <div className="flex items-center mt-1.5">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${
                      i < Math.floor(productRating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500 ml-1">
                ({productReviews || 0})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="mt-1.5 flex items-center space-x-2">
            <span className="text-base font-semibold text-gray-900">
              {formatPrice(productPrice)}
            </span>
            {(product.precioOriginal || product.originalPrice) && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.precioOriginal || product.originalPrice)}
              </span>
            )}
          </div>

          {/* Available Colors */}
          {(product.colores || product.colors) && (product.colores || product.colors).length > 0 && (
            <div className="mt-2 flex space-x-1">
              {(product.colores || product.colors).slice(0, 4).map((color, index) => (
                <div
                  key={index}
                  className="w-3 h-3 rounded-full border border-gray-300"
                  style={{ backgroundColor: color.codigo || color }}
                  title={color.nombre || color}
                />
              ))}
              {(product.colores || product.colors).length > 4 && (
                <span className="text-xs text-gray-500 ml-1">
                  +{(product.colores || product.colors).length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;