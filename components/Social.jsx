import Link from "next/link";

import { FaGithub, FaLinkedinIn, FaYoutube, FaTwitter } from "react-icons/fa";
import { SiLeetcode, SiCodechef, SiGeeksforgeeks } from "react-icons/si";

const socials = [
  { icon: <FaGithub />, path: "https://github.com/mustaq888" },
  {
    icon: <FaLinkedinIn />,
    path: "https://www.linkedin.com/in/shaik-musthaq-ahammed-a696b8301?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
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
