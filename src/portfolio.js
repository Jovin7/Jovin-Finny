/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Jovin Finny",
  title: "Hi all, I'm Jovin",
  subTitle: emoji(
    "Skilled Unity XR Developer with 4+ years of experience building immersive VR, AR, and MR applications using C#, Unity, and cross-platform deployment for WebGL, Android, and Oculus."
  ),
  resumeLink: "", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Jovin7",
  linkedin: "https://linkedin.com/in/jovinfinny",
  gmail: "jovinfy@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "IMMERSIVE VR/AR/MR EXPERIENCES | PERFORMANCE OPTIMIZATION | SCALABLE ARCHITECTURE",
  skills: [
    emoji(
      "⚡ Building immersive VR, AR, and MR applications using C# and Unity"
    ),
    emoji("⚡ Cross-platform deployment for WebGL, Android, and Oculus Quest 2/3"),
    emoji(
      "⚡ Performance optimization and VR training simulations"
    ),
    emoji(
      "⚡ REST API Integration and scalable modular architecture development"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Unity",
      fontAwesomeClassname: "fab fa-unity"
    },
    {
      skillName: "C#",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "Android",
      fontAwesomeClassname: "fab fa-android"
    },
    {
      skillName: "C++",
      fontAwesomeClassname: "fas fa-cogs"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Anna University, Kanchipuram",
      logo: require("./assets/images/harvardLogo.png"), // Placeholder logo
      subHeader: "Bachelor of Science in Mechanical Engineering",
      duration: "2013 - 2017",
      desc: "",
      descBullets: []
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Unity/XR",
      progressPercentage: "95%"
    },
    {
      Stack: "C# / C++",
      progressPercentage: "90%"
    },
    {
      Stack: "VR Optimization",
      progressPercentage: "85%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Senior Unity Developer",
      company: "Mako IT Lab",
      companylogo: require("./assets/images/Mako Logo.png"),
      date: "Feb 2025 – Present",
      desc: "Designed and implemented interactive VR training workflows using Unity and C#. Built simulations for warehouse operations, lathe machine training, trolley movement, and fire extinguisher usage.",
      descBullets: [
        "Optimized VR performance and conducted testing to ensure realism and safety compliance.",
        "Led development of modular and scalable XR solutions tailored to client requirements."
      ]
    },
    {
      role: "Senior Associate",
      company: "Novac Technology Solutions",
      companylogo: require("./assets/images/Novac Logo.jpg"),
      date: "Dec 2023 – Dec 2024",
      desc: "Developed VR-based house customization platform for Asian Paints with REST API integration.",
      descBullets: [
        "Implemented object pooling, search, and sorting for performance optimization.",
        "Reduced VR loading time by 30% through asset optimization and scene management.",
        "Collaborated with UI/UX teams to improve interactivity and usability."
      ]
    },
    {
      role: "Associate Unity Developer",
      company: "Ruah Tech Solutions",
      companylogo: require("./assets/images/Ruah.jpg"),
      date: "Feb 2023 – Dec 2023",
      desc: "Built Lifeverse metaverse platform using Photon PUN for real-time multi-user interactions.",
      descBullets: [
        "Integrated real-time location sharing using JavaScript-Unity bridge.",
        "Ensured cross-platform compatibility for Android and Oculus devices."
      ]
    },
    {
      role: "Unity Developer",
      company: "Highbrow Interactive",
      companylogo: require("./assets/images/highbrow.png"),
      date: "Feb 2022 – Jan 2023",
      desc: "Developed VR-based training simulations for SIFY Simulation Lab.",
      descBullets: [
        "Added voice command features using Unity speech recognition plugins.",
        "Implemented analytics tracking to improve user experience and performance."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Recent Projects",
  subtitle: "IMMERSIVE SIMULATIONS AND TOOLS",
  projects: [
    {
      image: require("./assets/images/Mako Logo.png"),
      projectName: "MR FireSafety Training",
      projectDesc: "The project showcases how real-world sensor data can be connected to a Unity-based MR environment to visualize fire hazards, trigger alerts, and guide users through safety procedures. This concept can be applied to industrial training, smart buildings, and workplace safety simulations.",
      video: "https://www.youtube.com/embed/kE65v-cQvOM",
      footerLink: []
    },
    {
      image: require("./assets/images/Mako Logo.png"),
      projectName: "Warehouse VR Training",
      projectDesc: "The training module covers real-world warehouse scenarios including PPE usage, routine work procedures, lathe machine operation, goods handling/delivery workflow, and fire safety awareness. The goal is to improve learning, reduce risk, and provide hands-on practice without real-world hazards.",
      video: "https://www.youtube.com/embed/nFPYpIjCIFY",
      footerLink: []
    },
    {
      image: require("./assets/images/pwaLogo.webp"),
      projectName: "Asian Paints Customization Tool",
      projectDesc: "The application fetches live data such as paint shades, textures, and design options through Asian Paints APIs and applies them dynamically to 3D environments. The experience supports both traditional keyboard/mouse interaction and immersive VR controls for a more engaging design exploration.",
      video: "https://www.youtube.com/embed/GLusofG-fZE", // YouTube embed URL – optional
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [],
  display: false // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-6382006485",
  email_address: "jovinfy@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
