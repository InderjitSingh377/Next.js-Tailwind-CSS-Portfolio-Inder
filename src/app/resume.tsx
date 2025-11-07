"use client";

import DownloadButton from '../common/components/DownloadButton/DownloadButton';
import { Typography, Button } from "@material-tailwind/react";
import {
  ChartBarIcon,
  PuzzlePieceIcon,
  CursorArrowRaysIcon,
} from "@heroicons/react/24/solid"; // Removed unused ArrowRightIcon
import { ResumeItem } from "@/components";

// Ensure the icon names here match the imported component names
const RESUME_ITEMS = [
  {
    icon: ChartBarIcon, // Using the imported icon component directly
    children: "Bachelor of Technology in Computer Science Engineering",
  },
  {
    icon: PuzzlePieceIcon, // Using the imported icon component directly
    children: "Coursera Certificate",
  },
  {
    icon: CursorArrowRaysIcon, // Using the imported icon component directly
    children: "Frontend Framework with React.js & Backend with Spring Boot",
  },
];
const cvPath = "/cv.pdf"; 
export function Resume() {
  return (
    <section className="px-8 py-24">
      <div className="container mx-auto grid w-full grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <div className="col-span-1">
          <Typography variant="h2" color="blue-gray">
            My Resume
          </Typography>
          <Typography className="mb-4 mt-3 w-9/12 font-normal !text-gray-500">
            Highly skilled and creative **Full-Stack Web Developer** with
            experience in crafting visually stunning and functionally robust
            websites and web applications.
          </Typography>
          
          <a
      href={cvPath} // Use the public path
      download="cv-PDF-document"
      target="_blank"
      rel="noopener noreferrer"
    >
            {/* Using the standard Material Tailwind Button for consistency and passing 'children' */}
            <Button color="blue" className="flex items-center gap-2">
              <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth={2} 
                  stroke="currentColor" 
                  className="w-4 h-4"
              >
                  <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" 
                  />
              </svg>
              Download CV
            </Button>
          </a>
        </div>
        <div className="col-span-1 grid gap-y-6 lg:ml-auto pr-0 lg:pr-12 xl:pr-32">
          {RESUME_ITEMS.map((props, idx) => (
            <ResumeItem key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Resume;