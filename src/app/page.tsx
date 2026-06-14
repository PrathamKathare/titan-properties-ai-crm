import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import AboutTitan from "@/components/sections/AboutTitan";
import WhyTitan from "@/components/sections/WhyTitan";
import FeaturedProperties from "@/components/sections/FeaturedProperties";
import Leadership from "@/components/sections/Leadership";
import CTA from "@/components/sections/CTA";
import TitanPark from "@/components/sections/TitanPark";
import Amenities from "@/components/sections/Amenities";
import PaymentPlans from "@/components/sections/PaymentPlans";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutTitan />
      <TitanPark />
      <Amenities />
      <PaymentPlans />
      <WhyTitan />
      <FeaturedProperties />
      <Leadership />
      <CTA />
      <Footer />
    </>
  );
}