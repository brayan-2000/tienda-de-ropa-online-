import React from 'react';
import { Award, Heart, Leaf, Lightbulb, Target, TrendingUp, Users, Globe, Shield, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20"></div>
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80&fit=crop" 
            alt="Fashion" 
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-block mb-6">
              <Sparkles className="h-16 w-16 text-cyan-400 mx-auto animate-pulse" />
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Sobre Nosotros
            </h1>
            <p className="text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed font-light">
              En Luxe Line, nos apasiona la moda y creemos que cada prenda debe reflejar tu estilo único. 
              Ofrecemos ropa de calidad para quienes buscan elegancia y comodidad en su día a día.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      {/* Mission Section with Image */}
      <section className="py-20 -mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-white rounded-[2.5rem] shadow-2xl p-12 transform hover:scale-105 transition-all duration-500">
                <div className="inline-block p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-6">
                  <Target className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Nuestra Misión
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Nuestra misión es brindarte las mejores prendas a precios accesibles, con la mejor calidad y estilo que mereces.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Fundada en 2020, Luxe Line ha crecido hasta convertirse en una marca reconocida por su compromiso con la calidad 
                  y las tendencias de moda actuales. Trabajamos con los mejores materiales y proveedores para garantizar que cada 
                  prenda cumpla con nuestros estándares de excelencia.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80&fit=crop" 
                  alt="Fashion Store" 
                  className="w-full h-[500px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p className="text-white text-2xl font-bold">Calidad en Cada Detalle</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-300 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-[1.5rem] mb-6">
              <Award className="h-12 w-12 text-white" />
            </div>
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Valores de la Marca
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Los pilares que sostienen nuestra pasión por la moda
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-[2rem] p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-3 duration-300 border-t-4 border-blue-500">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-6 shadow-lg">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Compromiso con la Calidad</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Cada prenda es seleccionada y verificada para garantizar los más altos estándares de excelencia.
              </p>
            </div>

            <div className="bg-white rounded-[2rem] p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-3 duration-300 border-t-4 border-pink-500">
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-6 shadow-lg">
                <Heart className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Moda Accesible para Todos</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Creemos que la moda de calidad debe estar al alcance de todos, sin comprometer el estilo.
              </p>
            </div>

            <div className="bg-white rounded-[2rem] p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-3 duration-300 border-t-4 border-green-500">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-6 shadow-lg">
                <Leaf className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Respeto al Medio Ambiente</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Trabajamos con proveedores que garantizan prácticas sostenibles y responsables.
              </p>
            </div>

            <div className="bg-white rounded-[2rem] p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-3 duration-300 border-t-4 border-purple-500">
              <div className="bg-gradient-to-br from-purple-500 to-indigo-500 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-6 shadow-lg">
                <TrendingUp className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Innovación en Tendencias</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Constantemente buscamos las últimas tendencias para ofrecerte lo mejor en moda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full bg-gradient-to-br from-blue-200 to-purple-200 rounded-[2.5rem]"></div>
              <div className="relative bg-white rounded-[2.5rem] shadow-2xl p-10 transform hover:scale-105 transition-all duration-500">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-yellow-500 to-orange-500 w-16 h-16 rounded-[1.5rem] flex items-center justify-center mr-4 shadow-lg">
                    <Lightbulb className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                    Cómo Surgió la Idea
                  </h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Luxe Line nació del sueño de crear moda que combine elegancia y comodidad. Inspirados en las pasarelas 
                  internacionales, pero pensando siempre en el día a día de nuestros clientes.
                </p>
                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                  <img 
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80&fit=crop" 
                    alt="Fashion Design" 
                    className="w-full h-64 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/30 to-transparent"></div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-6 -right-6 w-full h-full bg-gradient-to-br from-green-200 to-emerald-200 rounded-[2.5rem]"></div>
              <div className="relative bg-white rounded-[2.5rem] shadow-2xl p-10 transform hover:scale-105 transition-all duration-500">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-green-500 to-teal-500 w-16 h-16 rounded-[1.5rem] flex items-center justify-center mr-4 shadow-lg">
                    <Leaf className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                    Sostenibilidad
                  </h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Nos preocupamos por el medio ambiente, por eso trabajamos con proveedores que garantizan prácticas sostenibles 
                  y materiales responsables.
                </p>
                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                  <img 
                    src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80&fit=crop" 
                    alt="Sustainability" 
                    className="w-full h-64 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Differentiator Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=80&fit=crop" 
            alt="Fashion" 
            className="w-full h-full object-cover opacity-20"
            loading="lazy"
          />
        </div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-500 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
              <Sparkles className="h-12 w-12 text-cyan-400" />
            </div>
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Lo que nos Diferencia
            </h2>
            <p className="text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed font-light">
              A diferencia de otras marcas, en Luxe Line no solo vendemos ropa: ofrecemos experiencias de moda, 
              asesoría personalizada y colecciones exclusivas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105 shadow-2xl">
              <div className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-3">5+</div>
              <p className="text-xl text-gray-200 font-semibold">Años de Experiencia</p>
              <p className="text-gray-300 mt-2">Creciendo junto a ti</p>
            </div>
            <div className="text-center p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105 shadow-2xl">
              <div className="text-6xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-3">10K+</div>
              <p className="text-xl text-gray-200 font-semibold">Clientes Satisfechos</p>
              <p className="text-gray-300 mt-2">Confiando en nosotros</p>
            </div>
            <div className="text-center p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105 shadow-2xl">
              <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">100%</div>
              <p className="text-xl text-gray-200 font-semibold">Compromiso con la Calidad</p>
              <p className="text-gray-300 mt-2">Sin excepciones</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80&fit=crop" 
                  alt="Future Vision" 
                  className="w-full h-[500px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl font-bold text-white mb-2">Hacia el Futuro</h3>
                  <p className="text-gray-200 text-lg">Creando moda que trasciende</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-[2.5rem] shadow-2xl p-12 transform hover:scale-105 transition-all duration-500">
                <div className="inline-block p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-6">
                  <Target className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Proyección / Visión Futura
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Queremos convertirnos en la marca de moda líder en el país, llevando nuestras colecciones a cada rincón 
                  y creando una comunidad que viva y respire estilo.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Nuestro objetivo es expandirnos internacionalmente mientras mantenemos nuestro compromiso con la calidad, 
                  la sostenibilidad y la moda accesible.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-[1.5rem] shadow-md">
                    <Globe className="h-8 w-8 text-purple-600 mb-2" />
                    <p className="text-sm font-semibold text-gray-900">Expansión Global</p>
                  </div>
                  <div className="bg-white p-4 rounded-[1.5rem] shadow-md">
                    <Users className="h-8 w-8 text-pink-600 mb-2" />
                    <p className="text-sm font-semibold text-gray-900">Comunidad Activa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1920&q=80&fit=crop" 
            alt="Team" 
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
              <Users className="h-12 w-12 text-cyan-400" />
            </div>
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Nuestro Equipo
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Nuestro equipo está compuesto por apasionados de la moda que constantemente buscan las últimas tendencias 
              y diseños para ofrecerte lo mejor en moda contemporánea.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
              <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Shield className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 text-center">Diseñadores Expertos</h3>
              <p className="text-gray-300 text-center">
                Profesionales con años de experiencia en la industria de la moda
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Heart className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 text-center">Atención Personalizada</h3>
              <p className="text-gray-300 text-center">
                Equipo dedicado a brindarte la mejor experiencia de compra
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Lightbulb className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 text-center">Innovación Constante</h3>
              <p className="text-gray-300 text-center">
                Siempre atentos a las últimas tendencias y tecnologías
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
