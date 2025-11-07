// Projects.jsx

"use client";

import { ProjectCard } from "@/components";
import { Typography } from "@material-tailwind/react";
import { getImagePrefix } from "../../utils/utils";
// 1. IMPORT THE LINK COMPONENT
import Link from 'next/link';

// Helper function to create a URL-friendly slug from the title
const createSlug = (title: string) => title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

const PROJECTS = [
  {
    img: `${getImagePrefix()}image/java.jpg`,
    title: "JAVA",
    // 2. ADD A DYNAMIC HREF (path to your note detail page)
    href: "/javanotes", // e.g., /notes/java
  },
  {
    img: `${getImagePrefix()}image/pythonn.jpg`,
    title: "PYTHON",
    href: `/notes/${createSlug("PYTHON")}`, // e.g., /notes/python
  },
  {
    img: `${getImagePrefix()}image/dsa.png`,
    title: "DATA STRUCTURE ALGORITHM (DSA)",
    href: `/notes/${createSlug("DATA STRUCTURE ALGORITHM (DSA)")}`, // e.g., /notes/data-structure-algorithm-dsa
  },
  {
    img: `${getImagePrefix()}image/dbmss.png`,
    title: "DATA BASE MANAGEMENT SYSTEM (DBMS)",
    href: "/dbms",
  },
  {
    img: `${getImagePrefix()}image/vite.jpg`,
    title: "Vite + React",
    href: "/reacttjs",
  },
  {
    img: `${getImagePrefix()}image/git.png`,
    title: "Git & GitHub",
    href: "/github", 
  },
  {
    img: `${getImagePrefix()}image/springg.jpg`,
    button:'See detailss',
    title: "Spring Boot",
    href: "/springboot",
  },
  {
    img: `${getImagePrefix()}image/mysql.jpg`,
    title: "MySQL",
    href: "/sql",
  },
];

export function Projects() {
  return (
    <section className="py-28 px-8">
      <div className="container mx-auto mb-20 text-center">
        <Typography variant="h2" color="blue-gray" className="mb-4">
          My Coding Notes
        </Typography>
        <Typography
          variant="lead"
          className="mx-auto w-full px-4 font-normal !text-gray-500 lg:w-6/12"
        >
          My personal development handbook! It's a clean, constantly updated resource filled
          with practical code snippets and straightforward explanations of architecture, 
          data structures, and the daily tooling that makes building software possible. 
          It's the knowledge I rely on every day.🚀
        </Typography>
      </div>
      <div className="container mx-auto grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 xl:grid-cols-4">
        {PROJECTS.map((props, idx) => (
          // 3. WRAP THE CARD WITH NEXT.JS LINK
          // The 'passHref' prop is often necessary when wrapping a custom component like ProjectCard
          // for full accessibility and correct behavior, especially if ProjectCard doesn't render an <a> tag itself.
          <Link 
            key={idx} 
            href={props.href} 
            passHref 
            className="block h-full transition-shadow duration-300 hover:shadow-xl rounded-lg" // Optional: Added styles for hover effect
          >
            {/* ProjectCard will be the content inside the Link */}
            <ProjectCard {...props} />
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Projects;