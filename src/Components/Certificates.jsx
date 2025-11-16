import React, { useState } from "react";
import certificates from "../data/certificates";

function CertificateCard({ image, title, description, onClick }) {
  return (
    <div className="w-80 min-w-[20rem] bg-white/10 backdrop-blur-md border border-[#37BCF8]/20 shadow-xl rounded-2xl flex flex-col items-center h-[360px] mx-4 p-5 transition-transform duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer group">
      <img src={image} className="h-48 sm:h-36 w-full object-contain rounded-xl mb-4 bg-white/30 group-hover:shadow-lg transition-all" alt={title} onClick={onClick} />
      <div className="text-xl font-bold mb-2 text-[#37BCF8] text-center drop-shadow">{title}</div>
      <div className="w-11/12 h-1/2 overflow-y-auto leading-relaxed text-sm mx-auto pb-2 text-center text-gray-200">
        {description}
      </div>
    </div>
  );
}

function Certificates() {
  const [selected, setSelected] = useState(null);
  return (
    <section id="certificates" className="text-white min-h-screen flex flex-col justify-center w-full ">
      <div className="max-w-6xl px-4 md:mx-auto">
        <h2 className="text-4xl font-extrabold text-center text-[#37BCF8] drop-shadow-lg mb-2">Certificates</h2>
        <p className="text-center text-lg text-gray-300 mb-10">My achievements and recognitions</p>
        <div className="relative w-full overflow-x-hidden">
          <div className="flex w-max animate-marquee">
            {certificates.concat(certificates).map((cert, idx) => (
              <CertificateCard key={idx} {...cert} onClick={() => setSelected(cert)} />
            ))}
          </div>
        </div>
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fadein" onClick={() => setSelected(null)}>
          <div className="relative flex flex-col items-center" onClick={e => e.stopPropagation()}>
            <button
              className="absolute -top-8 right-1/2 translate-x-1/2 bg-[#232526] border-2 border-[#37BCF8] text-white rounded-full p-3 shadow-xl hover:bg-[#37BCF8] hover:text-[#232526] transition-colors z-10"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' /></svg>
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              className="max-w-[90vw] max-h-[80vh] rounded-2xl border-4 border-[#37BCF8] shadow-2xl bg-white/80 p-4"
            />
            <div className="text-center text-2xl font-bold text-[#37BCF8] mt-6 drop-shadow-lg">{selected.title}</div>
            <div className="text-center text-base text-gray-200 mt-2 max-w-xl">{selected.description}</div>
          </div>
        </div>
      )}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        @keyframes fadein {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadein {
          animation: fadein 0.3s;
        }
      `}</style>
    </section>
  );
}

export default Certificates; 