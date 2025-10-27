import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  const links = [
    {
      title: "Founders",
      href: "#",
    },
    {
      title: "Guide",
      href: "#",
    },
    {
      title: "Pricing",
      href: "#",
    },
    {
      title: "Log In",
      href: "#",
    },
  ];
  return (
    <div className="flex items-center justify-between py-3 px-2">
      <Link href={"/"}>
        <Image
          draggable={false}
          loading="lazy"
          src={"/finta-logo-light.svg"}
          height={60}
          width={60}
          alt="logo"
        />
      </Link>
      <div className="flex gap-5 justify-between items-center">
        {Array.isArray(links) &&
          links.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              className="text-neutral-800 text-sm font-medium hover:text-neutral-600 transition duration-200"
            >
              {link.title}
            </Link>
          ))}
        <button className="bg-[#2579F4] px-4 py-2 rounded-lg text-white shadow-lg text-shadow-md text-sm font-bold tracking-wide">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Navbar;
