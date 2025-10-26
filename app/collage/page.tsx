'use client';

import Link from 'next/link';

export default function Collage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 text-6xl float">💖</div>
        <div className="absolute top-20 right-20 text-4xl float" style={{ animationDelay: '1s' }}>💕</div>
        <div className="absolute bottom-20 left-20 text-5xl float" style={{ animationDelay: '2s' }}>💗</div>
        <div className="absolute bottom-10 right-10 text-3xl float" style={{ animationDelay: '3s' }}>💓</div>
      </div>

      {/* Main content */}
      <div className="text-center z-10 fade-in">
        <h1 className="text-6xl md:text-8xl font-bold mb-8 heartbeat">
          THIS IS WE PHOTO
        </h1>
        <p className="text-2xl md:text-4xl mb-12">
         💖 karna kita gapernah foto jadi aku ngisi seadanya hehe 💖
        </p>

        <p className="text-2xl md:text-4xl mb-12">
        💖 next meeting we have to increase the documentation, okay? 💖
        </p>


        {/* Photo Collage Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12 max-w-4xl">
          <img src="/images/WhatsApp Image 2025-10-26 at 21.30.56_a9901621.jpg" alt="Photo 1" className="aspect-square object-cover rounded-lg" />
          <img src="/images/WhatsApp Image 2025-10-26 at 21.30.57_8693db91.jpg" alt="Photo 2" className="aspect-square object-cover rounded-lg" />
          <img src="/images/WhatsApp Image 2025-10-26 at 21.30.57_aececc8b.jpg" alt="Photo 3" className="aspect-square object-cover rounded-lg" />
          <img src="/images/WhatsApp Image 2025-10-26 at 21.30.58_6f7cc4a5.jpg" alt="Photo 4" className="aspect-square object-cover rounded-lg" />
          <img src="/images/WhatsApp Image 2025-10-26 at 21.30.58_350ed086.jpg" alt="Photo 5" className="aspect-square object-cover rounded-lg" />
          <img src="/images/WhatsApp Image 2025-10-26 at 21.30.58_c13e22ee.jpg" alt="Photo 6" className="aspect-square object-cover rounded-lg" />
        </div>

        <Link href="/">
          <button className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-colors duration-300">
            Back to Home 💖
          </button>
        </Link>
      </div>
    </div>
  );
}
