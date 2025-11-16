import React from "react";
import Timeline from "./Custom/Timeline";
import { experience } from "../data/title";
import { internship } from "../data/internship";

function Internship() {
  return (
    
    <div className="md:w-10/12 w-11/12 mx-auto text-white py-10" id="experience">
      <div className="text-4xl font-extrabold text-center text-[#37BCF8] drop-shadow-lg mb-2">Internship and Achivement</div>
      <p className="text-center text-lg text-gray-300 mb-10">My Interships and Achivements</p>
      <div className="w-full py-6">
        {internship.map((element, index) => {
          const leftSide = index % 2 === 0;
          const first = index === 0;
          const last = index === internship.length - 1;

          return (
            <Timeline
              key={element.year}
              year={element.year}
              date={element.date}
              organization={element.organization}
              title={element.title}
              participation={element.participation}
              position={element.position}
              responsibility={element.responsibility}
              first={first}
              last={last}
              leftSide={leftSide}
            />
          );
          
        })}
      </div>
    </div>



  );
}

export default Internship;
