// import Home from "./Components/Home";
import AboutMe from "./Components/AboutMe";
import NavBar from "./Components/Custom/NavBar";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
// import Footer from "./Components/Footer";
import Internship from "./Components/Internship";
import Certificates from "./Components/Certificates";
import Newtext from "./Components/Newtext";
// import Footer1 from "./Components/Footer1";

function App() {
  return (
    <div className="w-full h-full font-mono">
      <div className="w-full border-0 justify-center">
        <NavBar />
        <div className="w-full bg-[#10172A] pt-10">
          <Newtext/>
          {/* <Home /> */}
          <AboutMe />
          <Experience />
          <Internship/>
          <Projects />
          <Certificates />
          <Contact />
        
        </div>
        {/* <Footer /> */}
        {/* <Footer1/> */}
        
      </div>
    </div>
  );
}

export default App;
