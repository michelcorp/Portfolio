import React from 'react';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  const handleGoBack = () => {
    window.history.back();
  };

  const handleGoHome = () => {
    // BASE_URL keeps this working under the /portofolio_v5/ GitHub Pages path.
    window.location.href = import.meta.env.BASE_URL;
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-8xl md:text-9xl font-semibold tracking-tight text-[#1d1d1f] mb-4">
            404
          </h1>
          <div className="w-24 h-1 bg-[#1d1d1f] mx-auto rounded-full"></div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#1d1d1f] mb-4">
            Page not found
          </h2>
          <p className="text-lg text-[#6e6e73] max-w-md mx-auto leading-relaxed">
            The page you are looking for may have been moved, removed, or never existed.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleGoBack}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-black/5 text-[#1d1d1f] hover:bg-black/10 transition-colors duration-200"
          >
            <ArrowLeft size={20} />
            Go back
          </button>

          <button
            onClick={handleGoHome}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#1d1d1f] text-white hover:bg-black transition-colors duration-200"
          >
            <Home size={20} />
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
