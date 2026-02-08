import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Story from "@/components/Story";
import Menu from "@/components/Menu";
import Space from "@/components/Space";
import Garden from "@/components/Garden";
import Quotes from "@/components/Quotes";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-stone-950">
      <Nav />
      <Hero />
      <Marquee />
      <Story />
      <Menu />
      <Space />
      <Garden />
      <Quotes />
      <Contact />
      <Footer />
    </main>
  );
}
