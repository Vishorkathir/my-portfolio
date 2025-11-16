// import React, { useState } from "react";
// import icon from "../assets/Vishor.jpg";
// import Typewriter from "typewriter-effect";
// import resume from "../assets/Vishor Resume.pdf";
// import resize from "../assets/resize.png";
// import resizeActive from "../assets/resize_active.png";
// import contact from "../assets/contact.png";
// import contactActive from "../assets/contact_active.png";
// import locationIcon from "../assets/location.png"
// // import { description, greetings, pronoun, location } from "../data/title";
// import { headline, name } from "../data/about";
// import ButtonWithImage from "./Custom/ButtonWithImage";
// // import Certificates from "./Components/Certificates";

// function Home() {
//   const [showModal, setShowModal] = useState(false);
//   return (

    




//     <div
//       className="text-white min-h-screen flex flex-col justify-center w-full overflow-x-hidden mt-4"
//       id="home"
//     >
//       <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-5xl mx-auto py-10 gap-10">
//         <div className="flex flex-col justify-between items-center  w-full md:w-7/12">
//           <div className="pb-4 text-4xl font-semibold text-left">{greetings}</div>
//           <div className="flex items-center gap-3 pb-4 justify-start">
//             <div className="text-2xl">{pronoun}</div>
//             <div className="text-5xl font-extrabold text-[#37BCF8] drop-shadow-lg">{name}</div>
//           </div>
//           <div className="pb-4 text-xl flex gap-2 justify-start">
//             <span className="text-xl">A</span>
//             <span className="text-[#37BCF8] font-bold">
//               <Typewriter
//                 options={{
//                   strings: description,
//                   autoStart: true,
//                   loop: true,
//                 }}
//               />
//             </span>
//           </div>
//           <div className="leading-loose text-lg mb-4 text-center">{headline}</div>
//           <div className="w-fit pt-3 flex items-center gap-2 justify-start mb-4">
//             <img src={locationIcon} className="object-contain w-5 h-5" />
//             <div className="text-base">{location}</div>
//           </div>
//           <div className="flex flex-row items-center gap-4 w-auto justify-start">
//             <a href={resume} target="_blank" rel="noreferrer">
//               <ButtonWithImage
//                 icon={resize}
//                 activeIcon={resizeActive}
//                 label="Resume"
//               />
//             </a>
//             <a href="#contact">
//               <ButtonWithImage
//                 icon={contact}
//                 activeIcon={contactActive}
//                 label="Contact Me"
//               />
//             </a>
//           </div>
//         </div>
//         <div className="w-full md:w-1/3 flex justify-center items-center mb-8" >
//           <img 
//             className="object-cover w-44 h-44 md:w-80 md:h-80 rounded border-4 shadow-lg cursor-pointer max-w-full"
//             style={{width:800, height:450}} 
//             src={icon} 
//             alt="Profile"
//             onClick={() => setShowModal(true)}
//           />
//         </div>
//       </div>
//       {showModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-fadein" onClick={() => setShowModal(false)}>
//           <div className="relative flex flex-col items-center" onClick={e => e.stopPropagation()}>
//             <button
//               className="absolute -top-8 right-1/2 translate-x-1/2 bg-[#232526] border-2 border-[#37BCF8] text-white rounded-full p-3 shadow-xl hover:bg-[#37BCF8] hover:text-[#232526] transition-colors z-10"
//               onClick={() => setShowModal(false)}
//               aria-label="Close"
//             >
//               <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' /></svg>
//             </button>
//             <img
//               src={icon}
//               alt="Profile Fullscreen"
//               className="max-w-[90vw] max-h-[80vh] rounded-2xl border-4 border-[#37BCF8] shadow-2xl bg-white/80 p-4"
//             />
//           </div>
//         </div>
//       )}
//       {/* <style>{`
//         @keyframes fadein {
//           from { opacity: 0; }
//           to { opacity: 1; }
//         }
//         .animate-fadein {
//           animation: fadein 0.5s;
//         }
//       `}</style> */}
//     </div>
//   );
// }

// export default Home;
