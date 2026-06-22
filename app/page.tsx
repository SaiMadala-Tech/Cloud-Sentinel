import Nav from "@/components/nav";
import Hero from "@/components/hero";
import Trust from "@/components/trust";
import Services from "@/components/services";
import Products from "@/components/products";
import HowItWorks from "@/components/how-it-works";
import Pricing from "@/components/pricing";
import TechStack from "@/components/tech-stack";
import About from "@/components/about";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Trust />
        <Services />
        <Products />
        <HowItWorks />
        <Pricing />
        <TechStack />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
