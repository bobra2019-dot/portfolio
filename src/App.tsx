import Header from "./components/Header";
import Hero from "./components/Hero";
import Works from "./components/Works";
import Footer from "./components/Footer";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  useReveal();

  return (
    <div className="min-h-screen bg-ink text-zinc-100">
      <Header />
      <main>
        <Hero />
        <Works />
      </main>
      <Footer />
    </div>
  );
}
