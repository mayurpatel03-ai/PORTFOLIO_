/* ============================================================
   EDIT THIS FILE ONLY. Everything on the website comes from here.
   Search for "EDIT" to find things worth double-checking.
   ============================================================ */
window.PORTFOLIO = {
  name: "Mayur Patel",                     // shown huge in the hero
  fullName: "Mayur P Patel",               // shown in the header, title and footer
  role: "B.Tech AIML student at REVA University",
  tagline: "I design and build web apps, and I'm looking for UI/UX internships where I can learn by shipping.",
  status: "Open to UI/UX internships",
  location: "Karnataka, India",            // EDIT if you want a different city
  email: "talktomayurpatel@gmail.com",
  phone: "+91 8867240519",                 // remove this line if you don't want your number public
  github: "https://github.com/mayurpatel03-ai",
  linkedin: "https://www.linkedin.com/in/mayur-patel-824aa3437/",
  resume: "resume.pdf",                    // EDIT: replace the resume.pdf file with your own

  about: [
    "I'm a B.Tech AIML student at REVA University, building on a diploma in Computer Science (CGPA 9.74). I like turning ideas into clean, usable screens and working apps.",
    "Outside class I lead media and marketing for the Orion Club at REVA, where I shoot and edit video. I'm looking for internships in UI/UX and related roles."
  ],

  // Newest first. Think of each entry as a release.
  education: [
    { version: "v3", years: "In progress", title: "B.Tech in Artificial Intelligence and Machine Learning", place: "REVA University", note: "2nd year, 3rd semester" },
    { version: "v2", years: "Completed",   title: "Diploma in Computer Science and Engineering", place: "Shanthiniketan Polytechnic, Ramanagara", note: "CGPA 9.74" },
    { version: "v1", years: "Completed",   title: "Class 10 (CBSE)", place: "MH National English Public School, Ramanagara", note: "" }   // EDIT: add your percentage in note
  ],

  leadership: [
    { badge: "Lead", years: "Current", title: "Media and Marketing Lead", place: "Orion Club, REVA University",
      note: "Leads media and marketing, and shoots and edits video content." }
  ],

  skills: [
    { group: "Core",           items: ["Python", "Data Structures & Algorithms", "AIML fundamentals"] },
    { group: "Frontend",       items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
    { group: "Backend and AI", items: ["Node.js", "Express", "Supabase", "Google Gemini API"] },
    { group: "Design and Media", items: ["UI/UX design", "Tinkercad 3D modelling", "Videography", "Video editing"] },
    { group: "Security",       items: ["Cyber security basics"] },
    { group: "Tools",          items: ["Git", "GitHub", "VS Code", "Vercel"] }
  ],

  projects: [
    {
      name: "DueWise",
      year: "2026",
      summary: "An AI-powered assignment deadline planner for students. Track assignments, weekly workload and progress, and get study recommendations from Gemini AI.",
      tags: ["React", "TypeScript", "Supabase", "Gemini AI"],
      image: "images/duewise.jpg",
      github: "https://github.com/mayurpatel03-ai/duewise",
      live: "https://duewise-six.vercel.app/"
    },
    {
      name: "MeetMind",
      image: "images/meetmind.jpg",
      year: "2026",
      summary: "A meeting memory and decision tracker. Upload a transcript and Gemini AI pulls out the decisions and action items so nothing is forgotten.",
      tags: ["React 19", "TypeScript", "Express", "Gemini API", "Tailwind CSS"],
      github: "https://github.com/mayurpatel03-ai/meet_mind",
      live: ""
    },
    {
      name: "IPL Ticket Booking",
      image: "images/ipl-ticket-booking.jpg",
      year: "",
      summary: "A web app for booking IPL match tickets.",                       // EDIT: describe what it does and the tech used
      tags: ["Web app"],
      github: "https://github.com/mayurpatel03-ai/ipl-ticket-booking",
      live: ""
    },
    {
      name: "Donation Management System",
      image: "images/donation-management.jpg",
      year: "",
      summary: "A system to record donations and manage donors in one place.",   // EDIT
      tags: ["Management system"],
      github: "https://github.com/mayurpatel03-ai/donation_management",
      live: ""
    },
    {
      name: "Doctor Appointment",
      image: "images/doctor-appointment.jpg",
      year: "",
      summary: "A web app for booking doctor appointments.",                     // EDIT
      tags: ["Web app"],
      github: "https://github.com/mayurpatel03-ai/doctor-appointment-",
      live: ""
    },
    {
      name: "3D Shape in Tinkercad",
      image: "images/tinkercad-3d-shape.jpg",
      year: "",
      summary: "A 3D shape modelled in Autodesk Tinkercad. The design project is linked from the button.",   // EDIT: say what the shape is
      tags: ["Tinkercad", "3D design"],
      github: "",
      live: "https://stitch.google.com/projects/17511139470284954933",
      liveLabel: "View design"
    }
  ],

  certificates: [
    { title: "The Complete Data Structures and Algorithms Course in Python", issuer: "Udemy", date: "Nov 19, 2026", detail: "46.5 hours, instructor Elshad Karimov",
      image: "certificates/udemy-dsa-python.jpg", verify: "https://ude.my/UC-e692cedc-cb30-4034-b2fa-4fe4cfaa350a" },
    { title: "Introduction to Cyber Security", issuer: "Infosys Springboard", date: "Sep 9, 2025", detail: "Course completion certificate",
      image: "certificates/infosys-cyber-security.jpg", verify: "https://verify.onwingspan.com" }
  ]
};
