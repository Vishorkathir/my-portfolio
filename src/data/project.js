import project from "../assets/projects/project.svg";
import weather from "../assets/projects/Weather.png";
import trust from "../assets/projects/trust IOT.png";
import sibi from "../assets/projects/dashboard.png";
import edumate from "../assets/projects/edumate.jpg";

const projects = [
  {
    name: "Weather Prediction",
    img: weather,
    description:
      "Developed by React Vite and API integration, fetching real-time data,ensuring responsive UI, and deploying on Netlify for seamless accessibility. Basically, used for predict the weather condition future of 2 days.",
    link: "https://github.com/Vishorkathir/My_Weather.git",
    demo:"https://ourweatherprediction.netlify.app/",
  },
  {
    name: "TrustIOT",
    img: trust,
    description:
      "Build a interface for IOT and Client’s communication messages can be secure and it communicate with encrypted message only, not a normal message. It used by the crypto and bcrypt. If the client can send themessage to IOT it will response. And the data can store in MongoDB",
    link: "https://github.com/Vishorkathir/Trust-IOT.git",
  },
  {
    name: "Chatbot",
    img: project,
    description:
            "Developed the login pages with validate the JWTtoken store in local session.With Gemini API for response.There are three plan is mentioned. If the selected plan is expriered the AI chatbot is invalid. ",
    link: "https://github.com/Vishorkathir",
    
  },
  {
    name: "SIBI-AI",
    img: sibi,
    description:
      "This project is focuses on AI study Platform with 3D model and this site is aim to transform traditionallearning with power of technology and AI.",
    link: "https://github.com/Vishorkathir",
   
  },
  {
    name: "Edumate",
    img: edumate,
    description:
      "This project is focuses on Edumate - personalized AI Agent for student and is use streamlit for frontend and Ollama for LLMs.",
    link: "https://github.com/Vishorkathir",
   
  },
];

export { projects };
