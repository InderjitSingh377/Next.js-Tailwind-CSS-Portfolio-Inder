import React from "react";
import {
  Navbar as MTNavbar,
  Collapse,
  Button,
  IconButton,
  Typography,
} from "@material-tailwind/react";
import {
  RectangleStackIcon,
  UserCircleIcon,
  CommandLineIcon,
  Squares2X2Icon,
  XMarkIcon,
  Bars3Icon,
  UserIcon,
  CpuChipIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/solid";
import {
  FaInstagram,
  FaGithub,
  FaGoogle,
  FaLinkedin,
  FaBlogger,
} from "react-icons/fa"; // 👈 new social icons
const NAV_MENU = [
  {
    name: "Code",
    icon: CodeBracketIcon,
  },
  {
    name: "With",
    icon: CpuChipIcon,
  },
  {
    name: "INDER",
    icon: UserIcon,
    href: "#",
  },
];

interface NavItemProps {
  children: React.ReactNode;
  href?: string;
}

function NavItem({ children, href }: NavItemProps) {
  return (
    <li>
      <Typography
        as="a"
        href={href || "#"}
        target={href ? "_blank" : "_self"}
        variant="paragraph"
        color="gray"
        className="flex items-center gap-2 font-medium text-gray-900"
      >
        {children}
      </Typography>
    </li>
  );
}

export function Navbar() {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen((cur) => !cur);

  React.useEffect(() => {
    window.addEventListener(
      "resize",
      () => window.innerWidth >= 960 && setOpen(false)
    );
  }, []);

  return (
    <MTNavbar shadow={false} fullWidth className="border-0 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <Typography color="blue-gray" className="text-lg font-bold" >
          INDER
        </Typography>
        <ul className="ml-10 hidden items-center gap-8 lg:flex">
          {NAV_MENU.map(({ name, icon: Icon, href }) => (
            <NavItem key={name} href={href}>
              <Icon className="h-5 w-5" />
              {name}
            </NavItem>
          ))}
        </ul>
        
        {/* ---- Social Icons (Replaced Sign In & Blogs) ---- */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="https://www.instagram.com/codewithinder__13"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-pink-500 transition"
          >
            <FaInstagram size={22} />
          </a>
          <a
            href="https://github.com/InderjitSingh377"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-black transition"
          >
            <FaGithub size={22} />
          </a>
          
          <a
            href="https://www.linkedin.com/inderjit-singh-73b297141/'"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            <FaLinkedin size={22} />
          </a>

          <a
            href="https://codewithinderr.blogspot.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            <FaBlogger size={22} />
          </a>
        </div>
        
        {/* ---- Mobile Menu Button ---- */}
        <IconButton
          variant="text"
          color="gray"
          onClick={handleOpen}
          className="ml-auto inline-block lg:hidden"
        >
          {open ? (
            <XMarkIcon strokeWidth={2} className="h-6 w-6" />
          ) : (
            <Bars3Icon strokeWidth={2} className="h-6 w-6" />
          )}
        </IconButton>
      </div>

      {/* ---- Mobile Dropdown ---- */}
      <Collapse open={open}>
        <div className="container mx-auto mt-3 border-t border-gray-200 px-2 pt-4">
          <ul className="flex flex-col gap-4">
            {NAV_MENU.map(({ name, icon: Icon }) => (
              <NavItem key={name}>
                <Icon className="h-5 w-5" />
                {name}
              </NavItem>
            ))}
          </ul>

          {/* Mobile social icons */}
          <div className="mt-6 mb-4 flex items-center gap-4 justify-center">
            <FaInstagram className="text-pink-500 w-6 h-6" />
            <FaGithub className="text-black w-6 h-6" />
            <FaGoogle className="text-red-500 w-6 h-6" />
            <FaLinkedin className="text-blue-600 w-6 h-6" />
          </div>
        </div>
      </Collapse>
    </MTNavbar>
  );
}

export default Navbar;
