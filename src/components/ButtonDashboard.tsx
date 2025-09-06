import Link from "next/link";
import React from "react"; // o "next/link" si usas Next.js

type ButtonProps = {
  text: string;
  href: string;
};

const CustomButton: React.FC<ButtonProps> = ({ text, href }) => {
  return (
    <Link
      href={href}
      className="flex items-center justify-center w-[496px] h-[106px] bg-[#c1fd35] text-black font-bold text-lg rounded-2xl shadow-md hover:brightness-110 transition-all"
    >
      {text}
    </Link>
  );
};

export default CustomButton;
