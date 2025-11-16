// import React from "react";
import { motion ,AnimatePresence} from "framer-motion";
import {  greetings, pronoun, location } from "../data/title";
import React, { useState,useEffect } from "react";
import icon from "../assets/Vishor.jpg";
// import Typewriter from "typewriter-effect";
import resume from "../assets/Vishor Resume.pdf";
import resize from "../assets/resize.png";
import resizeActive from "../assets/resize_active.png";
import contact from "../assets/contact.png";
// import Contact from "../Components/Contact";
import contactActive from "../assets/contact_active.png";
import locationIcon from "../assets/location.png"

import { headline, name } from "../data/about";
import ButtonWithImage from "./Custom/ButtonWithImage";



const ScaleInText = ({
  text = "Think Different"
}) => {
    
  return <h2 className="text-4xl md:text-6xl font-bold text-center">
            {text.split('').map((char, i) => <motion.span key={i} initial={{
      scale: 0,
      opacity: 0
    }} animate={{
      scale: 1,
      opacity: 1
    }} transition={{
      delay: i * 0.08,
      type: 'spring',
      stiffness: 150,
      damping: 10
    }} className="inline-block">
                    {char === ' ' ? '\u00A0' : char}
                </motion.span>)}
        </h2>;
        
};

//discription

const MorphingText = ({
  words = ["MERN Stacker", "Web Developer", "Java"],
  duration = 3000,
  className = ""
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % words.length);
    }, duration);
    return () => clearInterval(interval);
  }, [words.length, duration]);
  return <div className={`relative inline-block ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div key={currentIndex} initial={{
        opacity: 0,
        filter: "blur(10px)",
        scale: 0.8,
        rotateX: -90
      }} animate={{
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
        rotateX: 0
      }} exit={{
        opacity: 0,
        filter: "blur(10px)",
        scale: 1.2,
        rotateX: 90
      }} transition={{
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        filter: {
          duration: 0.6
        },
        scale: {
          duration: 0.6
        },
        rotateX: {
          duration: 0.8
        }
      }} className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent" style={{
        transformStyle: 'preserve-3d'
      }}>
          {words[currentIndex]}
        </motion.div>
      </AnimatePresence>
    </div>;
};

const Newtext = () => {

    const [showModal, setShowModal] = useState(false);
  return <div className="flex flex-col items-center justify-center font-sans p-4 ">
    
            {/* <ScaleInText text={greetings} />
            <ScaleInText text={pronoun} /> */}
            {/* <ScaleInText text={greetings} /> */}
            {/* <div className="text-5xl font-extrabold text-[#37BCF8] drop-shadow-lg">  <ScaleInText text={pronoun} /></div> */}
            <div
      className="text-white min-h-screen flex flex-col justify-center w-full overflow-x-hidden mt-4  "
      id="home"
    >
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-5xl mx-auto py-10 gap-10">
        <div className="flex flex-col justify-between items-center  w-full md:w-7/12">
          <div className="pb-4 text-4xl font-semibold text-left"><ScaleInText text={greetings} /></div>
          <div className="flex items-center gap-3 pb-4 justify-start">
            <div className="text-l"><ScaleInText text={pronoun}/></div>
            <div className="text-5xl font-extrabold text-[#37BCF8] drop-shadow-lg"><ScaleInText text= {name}/></div>
          </div>
          <div className="pb-4 text-xl flex gap-2 justify-start">
            {/* <span className="text-xl">A</span> */}
            <span className="text-[#37BCF8] font-bold">
            <MorphingText />
              {/* <Typewriter
                options={{
                  strings: description,
                  autoStart: true,
                  loop: true,
                }}
              /> */}
            </span>
          </div>
          <div className="leading-loose text-lg mb-4 text-center">{headline}</div>
          <div className="w-fit pt-3 flex items-center gap-2 justify-start mb-4">
            <img src={locationIcon} className="object-contain w-5 h-5" />
            <div className="text-base">{location}</div>
          </div>
          <div className="flex flex-row items-center gap-4 w-auto justify-start">
            <a href={resume} target="_blank" rel="noreferrer">
              <ButtonWithImage
                icon={resize}
                activeIcon={resizeActive}
                label="Resume"
              />
            </a>
            <a href="#contact">
              <ButtonWithImage
                icon={contact}
                activeIcon={contactActive}
                label="Contact Me"
              />
            </a>
          </div>
        </div>
        <div className="w-full md:w-1/3 flex justify-center items-center mb-8" >
          <img 
            className="object-cover w-44 h-44 md:w-80 md:h-80 rounded border-4 shadow-lg cursor-pointer max-w-full"
            style={{width:800, height:450}} 
            src={icon} 
            alt="Profile"
            onClick={() => setShowModal(true)}
          />
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-fadein" onClick={() => setShowModal(false)}>
          <div className="relative flex flex-col items-center" onClick={e => e.stopPropagation()}>
            <button
              className="absolute -top-8 right-1/2 translate-x-1/2 bg-[#232526] border-2 border-[#37BCF8] text-white rounded-full p-3 shadow-xl hover:bg-[#37BCF8] hover:text-[#232526] transition-colors z-10"
              onClick={() => setShowModal(false)}
              aria-label="Close"
            >
              <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' /></svg>
            </button>
            <img
              src={icon}
              alt="Profile Fullscreen"
              className="max-w-[90vw] max-h-[80vh] rounded-2xl border-4 border-[#37BCF8] shadow-2xl bg-white/80 p-4"
            />
          </div>
        </div>
      )}
      <style>{`
        @keyframes fadein {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadein {
          animation: fadein 0.5s;
        }
      `}</style>

        </div>
        </div>
        

};
export default Newtext;