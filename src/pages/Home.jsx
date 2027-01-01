import Hero from "../components/sections/Hero";
import SilkScroll from "../components/sections/SilkScroll";
import About from "../components/sections/About";
import Stats from "../components/sections/Stats";
import Press from "../components/sections/Press";
import ContentGrid from "../components/sections/ContentGrid";
import ZeliaBrand from "../components/sections/ZeliaBrand";
import Collaborations from "../components/sections/Collaborations";
import Contact from "../components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <SilkScroll />
      <About />
      <Stats />
      <Press />
      <ContentGrid />
      <ZeliaBrand />
      <Collaborations />
      <Contact />
    </>
  );
}
