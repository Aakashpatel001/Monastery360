import React, { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

export default function Monastery360Page() {
  return (
    <>
      <Head>
        <title>Monastery360 - Sacred Monasteries of Sikkim</title>
        <meta name="description" content="Explore Sikkim's sacred monasteries in 360° VR" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-[var(--light)] text-gray-800 font-sans">
        <Navbar />
        <Hero />
        <Footer />
      </div>
    </>
  );
}
