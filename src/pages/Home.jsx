import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { getAllProducts } from '../services/productService';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar productos destacados desde Firebase
  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        setLoading(true);
        const products = await getAllProducts();
        
        if (products.length === 0) {
          // Si no hay productos en Firebase, usar productos de ejemplo
          const mockProducts = [
            {
              id: 'featured-1',
              nombre: 'Polera Negra Premium',
              precio: 20.00,
              imagenURL: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
              categoria: 'Poleras',
              calificacion: 4.5,
              numeroReseñas: 23
            },
            {
              id: 'featured-2',
              nombre: 'Polera Verde',
              precio: 21.00,
              imagenURL: 'https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=400',
              categoria: 'Poleras',
              calificacion: 4.7,
              numeroReseñas: 67
            },
            {
              id: 'featured-3',
              nombre: 'Polera Celeste',
              precio: 20.00,
              imagenURL: 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400',
              categoria: 'Poleras',
              calificacion: 4.4,
              numeroReseñas: 34
            }
          ];
          setFeaturedProducts(mockProducts);
        } else {
          // Tomar los primeros 3 productos como destacados
          setFeaturedProducts(products.slice(0, 3));
        }
      } catch (error) {
        console.error('Error loading featured products:', error);
        // En caso de error, mostrar productos de ejemplo
        const mockProducts = [
          {
            id: 'example-featured',
            nombre: 'Polera Básica',
            precio: 18.00,
            imagenURL: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400',
            categoria: 'Poleras'
          }
        ];
        setFeaturedProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-800 via-slate-700 to-gray-800 text-white py-24">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Nueva Colección
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mt-2">
                  Primavera 2024
                </span>
              </h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                Descubre las últimas tendencias en moda con nuestra exclusiva 
                colección de primavera. Calidad premium, estilo incomparable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/products"
                  className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl inline-flex items-center justify-center transform hover:scale-105"
                >
                  Ver Novedades
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/products"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 inline-flex items-center justify-center"
                >
                  Explorar Productos
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=700&q=80"
                alt="Fashion Collection"
                className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Truck className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Envío Gratuito</h3>
              <p className="text-gray-600">
                Envío gratuito en pedidos superiores a $500
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Compra Segura</h3>
              <p className="text-gray-600">
                Pagos 100% seguros y protección de datos
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <RotateCcw className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Devolución Fácil</h3>
              <p className="text-gray-600">
                30 días para cambios y devoluciones
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-gray-50 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-slate-800 via-gray-700 to-slate-800 bg-clip-text text-transparent">
              Productos Destacados
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Descubre nuestra selección cuidadosamente curada de las piezas 
              más populares y tendencias de la temporada
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              <div className="col-span-full flex justify-center py-8">
                <LoadingSpinner size="large" />
              </div>
            ) : featuredProducts.length === 0 ? (
              <div className="col-span-full text-center py-8">
                <p className="text-gray-500">No hay productos destacados disponibles.</p>
              </div>
            ) : (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="bg-gradient-to-r from-slate-800 to-gray-800 text-white px-10 py-4 rounded-xl font-bold hover:from-slate-700 hover:to-gray-700 transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Ver Todos los Productos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>



      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Mantente al Día con las Últimas Tendencias
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Suscríbete a nuestro newsletter y recibe ofertas exclusivas, 
            nuevos lanzamientos y consejos de moda directamente en tu inbox
          </p>
          <div className="max-w-md mx-auto flex shadow-2xl">
            <input
              type="email"
              placeholder="Tu dirección de email"
              className="flex-1 px-6 py-4 rounded-l-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base"
            />
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-4 rounded-r-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg">
              Suscribirse
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;