'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [flowers, setFlowers] = useState<React.JSX.Element[]>([]);

  const createLoveRain = () => {
    const loveEmojis = ['💖', '💕', '💗', '💓', '💘', '💝'];
    const newLove = [];
    for (let i = 0; i < 30; i++) {
      const left = Math.random() * 100;
      const emoji = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
      newLove.push(
        <div
          key={i}
          className="flower"
          style={{
            left: `${left}vw`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          {emoji}
        </div>
      );
    }
    setFlowers(newLove);
    setTimeout(() => setFlowers([]), 10000); // Clear love rain after 10 seconds
  };

  useEffect(() => {
    // Auto-start some floating hearts
  }, []);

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
          HAII SAYAANGGG
        </h1>
        <p className="text-2xl md:text-4xl mb-12">
          Aku abis bikin websitee nihh buat kita hehe💕
        </p>
        <button
          onClick={createLoveRain}
          className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-colors duration-300 heartbeat"
        >
           COBA KLIK INI💖
        </button>
        <br />
        <Link href="/collage">
          <button className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-colors duration-300 mt-4">
            INI JUGA BISA DI KLIK LOO 📸
          </button>
        </Link>
      </div>

      {/* Love rain */}
      {flowers}
    </div>
  );
}
