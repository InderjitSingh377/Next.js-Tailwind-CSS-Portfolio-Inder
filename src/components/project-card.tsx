import Image from "next/image";
import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Button,
} from "@material-tailwind/react";

interface ProjectCardProps {
  img: string;
  title: string;
  
  buttonText?: string;


}

export function ProjectCard({ img, title, buttonText, }: ProjectCardProps) {
  return (
    <Card color="transparent" shadow={false}>
      <CardHeader floated={false} className="mx-0 mt-0 mb-6 h-48">
        <Image
          src={img}
          alt={title}
          width={768}
          height={768}
          className="h-full w-full object-cover"
        />
      </CardHeader>
      <CardBody className="p-0">
        <a
          href="#"
          className="text-blue-gray-900 transition-colors hover:text-gray-800"
        >
          <Typography variant="h5" className="mb-2">
          {title || "Default Project Title"} {/* Added fallback text */}
        </Typography>
        </a>
        {/* Only render the Typography component if desc has a value */}
        
      <Typography className="mb-6 font-normal !text-gray-900 !color-red">
        {buttonText || "Read More"} {/* Added fallback text */}
      </Typography>

        
      </CardBody>
    </Card>
  );
}

export default ProjectCard;
