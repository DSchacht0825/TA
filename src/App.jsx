import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Reviews from "./components/Reviews";
import ServiceArea from "./components/ServiceArea";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import StickyCallBar from "./components/StickyCallBar";
import "./App.css";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Reviews />
        <ServiceArea />
        <CTA />
      </main>
      <Footer />
      <StickyCallBar />
    </>
  );
}
