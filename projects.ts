export type Project = {
  title: string;
  what: string;
  why: string;
  result: string;
  link: string | null;
  noLinkReason: string | null;
};

// YOUR TURN start projects-data
export const projects: Project[] = [
  {
    title: "Aman Estate",
    what: "A real estate web application where users can browse properties, create accounts, and manage their own listings.",
    why: "I built this project to learn how to develop a complete full-stack application using the MERN stack.",
    result: "Implemented user authentication, property listing management, search and filtering, and image uploads using Cloudinary.",
    link: "https://aman-estate-web.vercel.app/",
    noLinkReason: null,
  },
  {
    title: "Travel Tour",
    what: "A multi-page travel website with Home, About, Services, Contact, and Sign Up pages.",
    why: "I built this project to practice React development and create a website with multiple pages and navigation.",
    result: "Created a website using React and Vite with separate pages and navigation.",
    link: "https://travel-tour-delta.vercel.app/",
    noLinkReason: null,
  },
];

// Chapter 3.4. Move your project write-ups here from content/site.md, field by field.

// YOUR TURN end projects-data
