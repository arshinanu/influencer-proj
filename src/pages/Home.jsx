import Hero from "../components/sections/Hero";
import Collaborations from "../components/sections/Collaborations";
import CaseStudies from "../components/sections/CaseStudies";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import Stats from "../components/sections/Stats";
import ZeliaBrand from "../components/sections/ZeliaBrand";
import ContentGrid from "../components/sections/ContentGrid";
import Testimonials from "../components/sections/Testimonials";
import Contact from "../components/sections/Contact";

/* Bands alternate white / maroon from top to bottom. */
export default function Home() {
  return (
    <>
      <Hero />            {/* white  */}
      <Collaborations />  {/* maroon */}
      <CaseStudies />     {/* white, then maroon */}
      <About />           {/* white  */}
      <Services />        {/* maroon */}
      <Stats />           {/* white  */}
      <ZeliaBrand />      {/* maroon */}
      <ContentGrid />     {/* white  */}
      <Testimonials />    {/* maroon */}
      <Contact />         {/* white  */}
    </>
  );
}
