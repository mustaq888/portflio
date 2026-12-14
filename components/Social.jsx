import Link from "next/link";

import { FaGithub, FaLinkedinIn, FaYoutube, FaTwitter } from "react-icons/fa";
import { SiLeetcode, SiCodechef, SiGeeksforgeeks } from "react-icons/si";

const socials = [
  { icon: <FaGithub />, path: "https://github.com/mustaq888", label: "GitHub profile" },
  {
    icon: <FaLinkedinIn />,
    path: "https://www.linkedin.com/in/mustaq888/", label: "LinkedIn profile",
  },
  
];

const Social = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {socials.map((item, index) => {
        return (
          <Link
            key={index}
            href={item.path}
            aria-label={item.label}
            className={iconStyles}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.icon}
          </Link>
        );
      })}
    </div>
  );
};

export default Social;
