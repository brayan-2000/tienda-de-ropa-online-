import React, { useEffect, useState } from 'react';

const PageLoader = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-slate-700 via-gray-700 to-slate-800 animate-fade-out pointer-events-none">
      <div className="text-center">
        <div className="relative">
          {/* Logo animado */}
          <h1 className="text-6xl md:text-8xl font-bold mb-4 animate-slide-up">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent animate-gradient">
              Luxe Line
            </span>
          </h1>
          
          {/* Línea animada */}
          <div className="h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-line-expand mx-auto" 
               style={{ width: '0%', animation: 'lineExpand 1.5s ease-out forwards' }}>
          </div>
          
          {/* Puntos de carga */}
          <div className="flex justify-center space-x-2 mt-8">
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes lineExpand {
          from {
            width: 0%;
          }
          to {
            width: 60%;
          }
        }

        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes fadeOut {
          0% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            visibility: hidden;
          }
        }

        .animate-slide-up {
          animation: slideUp 0.8s ease-out;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-fade-out {
          animation: fadeOut 3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default PageLoader;
