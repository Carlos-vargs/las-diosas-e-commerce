import React from 'react';
import HeroSection from '../components/home/HeroSection';
import InfoSection from '../components/home/InfoSection';
import ProductSlider from '../components/products/ProductSlider';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <InfoSection />
      <ProductSlider />
    </>
  );
}