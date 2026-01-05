import Hero from "../components/Hero";
import Skills from "../components/Skills";
import CaseStudies from "../components/CaseStudies";
import About from "../components/About";;
import Cert from "../components/Cert";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <CaseStudies />
      <Cert />
    </>
  );
};

export default Home;
