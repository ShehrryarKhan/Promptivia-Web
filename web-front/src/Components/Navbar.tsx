"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = (menuName: string) => {
    setOpenMenu(openMenu === menuName ? null : menuName);
  };

  const DROPDOWN_BG = "bg-[#1A0033]";
  const FIRST_ITEM_HIGHLIGHT = "text-sky-400 font-semibold";
  const HOVER_STYLE = "hover:bg-[#2a004d] hover:text-sky-400";


  const dropdownItems = {
    services: [
      { label: "View All Services", path: "/viewall" },
      { label: "SaaS Development", path: "/SaaSdevelopment" },
      { label: "Web Development", path: "/WebDevelopment" },
      { label: "AI Solutions", path: "/Ai&Solutions" },
      { label: "Custom Tools & Automation", path: "/CustomTools" },
      { label: "Rebuild & Redesign", path: "/Rebuild" },
      { label: "Data Solutions", path: "/DataSolutions" },
    ],
    digital: [
      { label: "AI & AUTOMATION Trends", path: "/Digital" },
      { label: "Application Development Best Practices", path: "/app-dev-best-practices" },
      { label: "Branding in the Digital Era", path: "/branding-digital-era" },
      { label: "SaaS Growth Strategies", path: "/saas-growth-strategies" },
    ],
    about: [
      { label: "About", path: "/About" },
      { label: "Contact", path: "/Contact" },
    ],
  };

  const handleClickItem = (path?: string) => {
    if (path) router.push(path);
    setOpenMenu(null);
  };

  const renderDropdown = (
    menuName: string,
    items: typeof dropdownItems.services,
    width?: string
  ) => {
    return (
      openMenu === menuName && (
        <ul
          className={`absolute left-0 top-full mt-2 w-[${width || "14rem"}] 
          rounded-md shadow-lg z-[9999] ${DROPDOWN_BG} text-white py-2`}
          onMouseLeave={() => setOpenMenu(null)}
        >
          {items.map((item, index) => (
            <li
              key={item.label}
              className={`px-4 py-2 text-sm cursor-pointer transition-all duration-200 
                ${index === 0 ? FIRST_ITEM_HIGHLIGHT : "text-gray-200"} 
                ${HOVER_STYLE}`}
              onClick={() => handleClickItem(item.path)}
            >
              {item.label}
            </li>
          ))}
        </ul>
      )
    );
  };

  return (
    <nav
      ref={navRef}
      className="bg-[#1A0033] text-white px-6 py-4 flex justify-between items-center relative z-50"
    >
      {/* Logo */}
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => router.push("/")}
      >
        PROMPTIVA
      </h1>

      {/* Menu */}
      <ul className="hidden md:flex space-x-6 text-sm font-medium">
        {/* Services */}
        <li className="relative">
          <button
            onClick={() => toggleMenu("services")}
            className="flex items-center space-x-1 cursor-pointer"
          >
            <span>Services</span>
            <span className="ml-1 text-xs">&#x25BC;</span>
          </button>
          {renderDropdown("services", dropdownItems.services, "14rem")}
        </li>

        {/* Case Studies */}
        <li
          className="cursor-pointer hover:text-sky-400 transition"
          onClick={() => router.push("/case-studies")}
        >
          Case Studies
        </li>

        {/* Digital Projects */}
        <li className="relative">
          <button
            onClick={() => toggleMenu("digital")}
            className="flex items-center space-x-1 cursor-pointer"
          >
            <span>Digital Projects</span>
            <span className="ml-1 text-xs">&#x25BC;</span>
          </button>
          {renderDropdown("digital", dropdownItems.digital, "14rem")}
        </li>

        {/* About */}
        <li className="relative">
          <button
            onClick={() => toggleMenu("about")}
            className="flex items-center space-x-1 cursor-pointer"
          >
            <span>About</span>
            <span className="ml-1 text-xs">&#x25BC;</span>
          </button>
          {renderDropdown("about", dropdownItems.about, "12rem")}
        </li>
      </ul>

      {/* Request Quote Button */}
      <button
        className="bg-gradient-to-r from-sky-500 to-purple-600 px-4 py-2 text-sm rounded-md cursor-pointer transition hover:opacity-90"
        onClick={() => router.push("/contact")}
      >
        Request Quote
      </button>
    </nav>
  );
}
