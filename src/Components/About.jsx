import React from "react";
import { about } from "../data/about";
import { aboutMe } from "../data/title";

function About() {
  return (
    <div className="min-[850px]:w-1/2 py-4">
      <div className="text-4xl font-extrabold text-center text-[#37BCF8] drop-shadow-lg mb-2">{aboutMe}</div>
      <p className="text-center text-lg text-gray-300 mb-10">Myself Introduction</p>
      <div className="sm:leading-loose sm:text-base leading-relaxed text-sm text-center">{about}</div>
    </div>
  );
}

export default About;
