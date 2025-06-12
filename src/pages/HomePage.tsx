import "../../public/css/bootstrap.min.css";
import "../../public/css/animate.min.css";
import "../../public/css/magnific-popup.css";
import "../../public/css/fontawesome-all.min.css";
import "../../public/css/flaticon.css";
import "../../public/css/jquery-ui.css";
import "../../public/css/odometer.css";
import "../../public/css/slick.css";
import "../../public/css/default.css";
import "../../public/css/style.css";
import "../../public/css/responsive.css";
import Preloader from "../components/layout/Preloader";
import { useState, useEffect } from "react";
import BannerSection from "../components/home/BannerSection";
import BrandSection from "../components/home/BrandSection";
import FeaturesSection from "../components/home/FeaturesSection";
import FeaturesProductsSection from "../components/home/FeaturesProductsSection";
import ShopSection from "../components/home/ShopSection";
import ProductFormula from "../components/home/ProductFormula";
import ProductIngredients from "../components/home/ProductIngredients";
import ProductVideo from "../components/home/ProductVideo";
import StatisticsArea from "../components/home/StatisticsArea";
import PrincingSection from "../components/home/PricingSection";
import TestimonialSection from "../components/home/TestimonialSection";
import ScrollTopButton from "../components/layout/ScrollTopButton";

export default function HomePage() {
  // const [isLoading, setIsLoading] = useState(true);

  // useEffect(() => {
  //   const timer = setTimeout(() => setIsLoading(false), 2000); // Simulate loading time
  //   return () => clearTimeout(timer);
  // }, []);

  // if (isLoading) {
  //   return <Preloader />;
  // }

  return (
    <>
      <ScrollTopButton />

      <main className="main-area fix">
        {/* Hero Banner Section */}
        <BannerSection />

        {/* Trusted Brands Section */}
        <BrandSection />

        {/* Key Features Section */}
        <FeaturesSection />

        {/* Featured Products Section */}
        <FeaturesProductsSection />

        {/* Product Video Showcase */}
        {/* <ProductVideo /> */}

        {/* Shop Section with Product Listings */}
        {/* <ShopSection /> */}

        {/* Statistics and Facts Section */}
        {/* <StatisticsArea /> */}

        {/* Product Formula Explanation */}
        <ProductFormula />

        {/* Product Ingredients Details */}
        <ProductIngredients />

        {/* Pricing Plans Section */}
        {/* <PrincingSection /> */}

        {/* Customer Testimonials Section */}
        {/* <TestimonialSection />w */}
      </main>
    </>
  );
}
