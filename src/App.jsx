import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Features from "./sections/Features";
import Pricing from "./sections/Pricing";
import Testimonials from "./sections/Testimonials";
import Footer from "./sections/Footer";
import LogoCloud from "./sections/Stats";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <div id="stats">
        <LogoCloud />
      </div>
      <div id="features">
        <Features />
      </div>
      <div id="pricing">
        <Pricing />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <Footer />
    </>
  );
}

export default App;
