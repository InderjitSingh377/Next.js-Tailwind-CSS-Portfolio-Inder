import React from 'react';

// --- Global Data and Utility ---

// Placeholder function definition for getImagePrefix()
// IMPORTANT: In a real Next.js/React project, this function should be defined 
// globally or imported from a utility file to resolve image paths correctly.
const getImagePrefix = () => 'https://placehold.co/400x250/505050/ffffff?text=';

// TypeScript Interface for Project objects
interface Project {
  img: string;
  title: string;
  desc: string;
  buttonText: string;
  buttonClasses: string;
  path: string;
}

// Project Data Array
const PROJECTS: Project[] = [
  {
    img: `${getImagePrefix()}JAVA`,
    title: "JAVA",
    desc: "Mobile app designed to help users discover and explore local restaurants and cuisines.",
    buttonText: "View Details",
    buttonClasses: "mt-4 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out",
    path: "/projects/java-app", 
  },
  {
    img: `${getImagePrefix()}PYTHON`,
    title: "PYTHON",
    desc: "Promotional landing page for a fitness website Summer Campaign. Form development included.",
    buttonText: "View Details",
    buttonClasses: "mt-4 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out",
    path: "/projects/python-campaign", 
  },
  {
    img: `${getImagePrefix()}DSA`,
    title: "DATA STRUCTURE ALGORITHM (DSA)",
    desc: "Mobile app designed to help users discover and explore local restaurants and cuisines.",
    buttonText: "View Details",
    buttonClasses: "mt-4 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out",
    path: "/projects/dsa-solver", 
  },
  {
    img: `${getImagePrefix()}DBMS`,
    title: "DATA BASE MANAGEMENT SYSTEM (DBMS)",
    desc: "Ecommerce website offering access to the latest and greatest gadgets and accessories.",
    buttonText: "View Details",
    buttonClasses: "mt-4 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out",
    path: "/projects/dbms-ecommerce", 
  },
  {
    img: `${getImagePrefix()}REACT`,
    title: "React",
    desc: "Mobile app designed to help users discover and explore local restaurants and cuisines.",
    buttonText: "View Details",
    buttonClasses: "mt-4 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out",
    path: "/projects/react-mobile", 
  },
  {
    img: `${getImagePrefix()}VITE`,
    title: "Vite",
    desc: "Promotional landing page for a fitness website Summer Campaign. Form development included.",
    buttonText: "View Details",
    buttonClasses: "mt-4 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out",
    path: "/projects/vite-landing-page", 
  },
  {
    img: `${getImagePrefix()}SPRING_BOOT`,
    buttonText: "View Details", 
    title: "Spring Boot",
    desc: "Mobile app designed to help users discover and explore local restaurants and cuisines.",
    buttonClasses: "mt-4 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out",
    path: "/projects/springboot-rest", 
  },
  {
    img: `${getImagePrefix()}MYSQL`,
    title: "MySQL",
    desc: "Ecommerce website offering access to the latest and greatest gadgets and accessories.",
    buttonText: "View Details",
    buttonClasses: "mt-4 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out",
    path: "/projects/mysql-database", 
  },
];

// --- Component Definitions ---

/**
 * Renders a single project card.
 * @param project The project data object.
 */
const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden transform transition duration-500 hover:scale-[1.02] hover:shadow-2xl border border-gray-100">
      
      {/* Project Image/Placeholder */}
      <div className="h-48 w-full bg-gray-200 flex items-center justify-center">
        <img 
          src={project.img} 
          alt={project.title} 
          className="w-full h-full object-cover"
          // Fallback image in case getImagePrefix doesn't work
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://placehold.co/400x250/505050/ffffff?text=No+Image';
          }}
        />
      </div>

      <div className="p-6 flex flex-col h-full">
        {/* Project Title */}
        <h3 className="text-xl font-extrabold text-gray-900 mb-2 uppercase tracking-wider">
          {project.title}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 flex-grow mb-4">
          {project.desc}
        </p>

        {/* Button/Link for Navigation */}
        <div className="mt-auto">
          <a href={project.path} target="_blank" rel="noopener noreferrer">
            <button className={project.buttonClasses}>
              {project.buttonText}
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};


/**
 * Main application component to display the entire portfolio grid.
 */
const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-sans">
      <header className="text-center py-8 mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-2">
          My Development Portfolio
        </h1>
        <p className="text-xl text-indigo-600 font-medium">
          A showcase of my recent projects.
        </p>
      </header>

      {/* Responsive Project Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-16">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
      
      <footer className="text-center text-gray-500 py-4 border-t border-gray-200 mt-8">
        © 2025 All Rights Reserved.
      </footer>
    </div>
  );
};

export default App;
