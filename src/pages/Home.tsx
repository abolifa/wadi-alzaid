import AboutWadiAlZaid from "@/components/about";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import ProductsSection from "@/components/products";
import WhyUs from "@/components/why-us";

const Home = () => {
  return (
    <>
      <Hero />
      <AboutWadiAlZaid />
      <WhyUs />
      <ProductsSection />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
