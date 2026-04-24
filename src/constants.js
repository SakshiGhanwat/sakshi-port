// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/acd.jpg';
import agcLogo from './assets/company_logo/prozure.png';
import newtonschoolLogo from './assets/company_logo/esparse.jpg';

// Education Section Logo's
import glaLogo from './assets/education_logo/jspm.png';
import bsaLogo from './assets/education_logo/gpa.jpg';
import vpsLogo from './assets/education_logo/pragati.jpg';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
// import csprepLogo from './assets/work_logo/gym.png';
import gymLogo from './assets/work_logo/gym.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import menu from './assets/work_logo/menu.png';
import recipe from './assets/work_logo/recipe.png';
import AI from './assets/work_logo/AI.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: webverseLogo,
      role: "Fullstack Developer Intern",
      company: "Academy skill Development",
      date: "jan 2025 - April 2025",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Node JS",
        "MongoDb",
        "Redux",
      ],
    },
    {
      id: 1,
      img: agcLogo,
      role: "Web Development Intern ",
      company: "Prozure Software pvt,ltd",
      date: "Dec 2023 - Jan 2024",
      desc: "Contributed to innovative projects as a Web Developer, leading both frontend using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
      skills: [
        "ReactJS",
        "JavaScript",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
    {
      id: 2,
      img: newtonschoolLogo,
      role: "Software Developer Intern",
      company: "Esparse Matrix Solution,Pune",
      date: "December 2023 - March 2024",
      desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
      skills: [
        "HTML",
        "CSS",
        "Javascript",
        "Bootstrap",
        "Figma",
        "Material UI",
        "java",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: glaLogo,
      school: "JSPM's Bhivarabai Sawant Institute of Technology & Research Wagholi,Pune",
      date: "Nov 2022 - July 2025",
      grade: "7.89",
      desc: "I have completed my BE in Information Technology from SPPU University, Mathura. During my Collage time, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge.",
      degree: "Bachelor of Engineering - BE",
    },
    {
      id: 1,
      img: bsaLogo,
      school: "Government Polytechnic Awasari",
      date: "Sept 2019 - Aug 2022",
      grade: "87.88%",
      desc: "I completed my Diploma in Information Technology from GPA College, Awasari. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development.",
      degree: "Diploma -  (Information Technology)",
    },
    {
      id: 2,
      img: vpsLogo,
      school: "Pragati Vidya Mandir,Indori",
      date: "Apr 2011 - March 2019",
      grade: "85.20%",
      desc: "I completed my class 5th to 10th education from Pragati Vidya Mandir,Indori,  under the SSC board, where I studied Science with Computer.",
      degree: "SSC(X), Science with Computer Application",
    },

  ];
  
  export const projects = [
    {
      id: 0,
      title: "Github Profile Detector",
      description:
        "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      image: githubdetLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/SakshiGhanwat/GithubProfileDetection",
      webapp: "https://githubprofiledetective.netlify.app/",
    },
    {
      id: 1,
      title: "Gym Management System",
      description:
        "Developed an Gym Management System using HTML, CSS, and JavaScript that interacts with users and performs basic smart responses through a simple and interactive web interface.",
      image: gymLogo,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/SakshiGhanwat/gym",
      webapp: "https://sakshighanwat.github.io/gym/Gym/",
    },
    {
      id: 2,
      title: "Movie Recommendation App",
      description:
        "A React-based web application that provides movie recommendations based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for movie enthusiasts.",
      image: movierecLogo,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/SakshiGhanwat/Movie-Recommendation-System",
      webapp: "https://movie-recommendation-app-jet.vercel.app/",
    },
    {
      id: 3,
      title: "Video Calling App",
      description:
       "A real-time video calling application built using React and ZEGOCLOUD SDK. Users can join video calls instantly using a room ID and enjoy smooth audio/video communication.",
      image: npmLogo,
      tags: ["React JS", "Node.js", "Validation"],
      github: "https://github.com/SakshiGhanwat/VideoCallingApp",
      webapp: "https://video-calling-app-ochre.vercel.app/",
    },
     {
      id: 4,
      title: "Aajacha Menu",
      description:
       "Codies Mess is a smart meal planning and mess management platform that helps users easily plan their daily meals while also enabling hotels and mess owners to grow their business digitally.",
      image: menu,
      tags: ["React JS", "Node.js","MongoDB", "Validation"],
      github: "https://github.com/SakshiGhanwat/Aajacha-Menu",
      webapp: "https://www.npmjs.com/package/cmtk-email-validator",
    },
     {
      id: 5,
      title: "Recipe Application",
      description:
       "The Recipe Application is designed to make cooking simple and enjoyable. Users can explore a variety of recipes, view detailed instructions, and save their favorite dishes.",
      image: recipe,
      tags: ["React JS", "API","css"],
      github: "https://github.com/SakshiGhanwat/React_Recipe",
      webapp: "https://sakshighanwat.github.io/rcp/Recipe/",
    },

{
      id: 6,
      title: "Ai Assistant",
      description:
      "A smart AI Assistant built using HTML, CSS, and JavaScript that can interact with users, answer queries, and perform basic tasks like a virtual assistant.",
      image: AI,
      tags: ["React JS", "API","css"],
      github: "https://github.com/SakshiGhanwat/AI",
      webapp: "https://sakshighanwat.github.io/AI/AI/",
    },




    {
      id: 7,
      title: "Image Search App",
      description:
        "A React.js-based image search application that allows users to search and download high-quality images from the web. Built using external APIs to ensure a vast library of results for various queries.",
      image: imagesearchLogo,
      tags: ["React JS", "API", "Search Feature", "CSS", "Javascript"],
      github: "https://github.com/SakshiGhanwat/ImageSearch",
      webapp: "https://sakshighanwat.github.io/ImageSearch/",
    },
    {
      id: 8,
      title: "Image Background Remover",
      description:
        "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
      image: removebgLogo,
      tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
      github: "https://github.com/SakshiGhanwat/ImageBackground",
      webapp: "https://sakshighanwat.github.io/ImageBackground/",
    },
  ];  