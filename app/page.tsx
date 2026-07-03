import Hero from "./components/Hero/hero";
import Features from "./components/Features/Features";
import Signup from "./components/Signup/Signup";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
export default function Home() {
  return (
    <main>
        <Navbar />
      <Hero />
      <Features />
      <Contact />
      <Signup />
      <Footer />
    </main>
  );
}
