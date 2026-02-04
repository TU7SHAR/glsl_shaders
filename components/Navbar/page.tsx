"use client";

import React, { useState, useEffect } from "react";
import { Search, ChevronDown, X } from "lucide-react";

const MENU_DATA: Record<string, { col1: string[]; col2: string[] }> = {
  Visit: {
    col1: [
      "Getty Center",
      "Getty Villa Museum",
      "Compare Museums",
      "Getty Store",
    ],
    col2: ["GettyGuide App", "Photo and Video Policy"],
  },
  "What's On": {
    col1: ["Highlights", "Calendar"],
    col2: ["Current Exhibitions", "Future Exhibitions", "Past Exhibitions"],
  },
  "Explore Art": {
    col1: ["Art Highlights", "Art Collection", "Talks & Videos"],
    col2: ["Images for Download", "Podcasts", "Teaching Materials"],
  },
  "Research & Conservation": {
    col1: ["Overview", "Projects & Initiatives", "Library"],
    col2: [
      "Research Collections",
      "Publications & Reports",
      "Databases, Tools & Technologies",
      "Professional Courses & Training",
    ],
  },
  Funding: {
    col1: ["Overview", "All Opportunities", "Residential Grants"],
    col2: ["Impact Reports", "Grants Database"],
  },
  About: {
    col1: [
      "About Getty",
      "News & Stories",
      "Facts",
      "History",
      "Leadership",
      "Careers",
      "Join & Give",
      "Contact & Connect",
    ],
    col2: [
      "Conservation Institute",
      "Foundation",
      "Museum",
      "Research Institute",
      "Publications",
    ],
  },
};

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 100 && currentScrollY < lastScrollY) {
        setIsVisible(true);
      } else if (currentScrollY <= 100 || currentScrollY > lastScrollY) {
        setIsVisible(false);
        if (!openMenu) setOpenMenu(null);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, openMenu]);

  return (
    <>
      {/* 1. CLICK-OUTSIDE BACKDROP */}
      {openMenu && (
        <div
          className="fixed inset-0 z-25 bg-black/10 backdrop-blur-[2px]"
          onClick={() => setOpenMenu(null)}
        />
      )}

      {/* 2. THE STICKY WHITE NAVBAR / MEGA MENU */}
      <div
        className={`fixed top-0 left-0 w-full bg-white z-150 transition-transform duration-500 border-b border-gray-200 
        ${isVisible || openMenu ? "translate-y-0" : "-translate-y-full"}`}
      >
        {/* TOP BAR: Horizontal Logo and Links */}
        <div className="flex justify-between items-center px-10 md:px-24 py-6">
          <div className="text-[44px] font-serif font-medium tracking-tight text-black select-none">
            Tushar Gautam
          </div>

          <div className="flex gap-8 items-center text-black font-semibold text-lg">
            {Object.keys(MENU_DATA).map((label) => (
              <button
                key={label}
                onClick={() => setOpenMenu(openMenu === label ? null : label)}
                className="flex items-center gap-1 group"
              >
                <span
                  className={
                    openMenu === label
                      ? "underline underline-offset-8 decoration-2"
                      : "group-hover:opacity-60"
                  }
                >
                  {label}
                </span>
                <ChevronDown
                  size={18}
                  className={
                    openMenu === label ? "rotate-180 transition-transform" : ""
                  }
                />
              </button>
            ))}
            <Search size={24} className="ml-4 cursor-pointer" />
          </div>
        </div>

        {/* MEGA MENU CONTENT (ONLY IF OPEN) */}
        {openMenu && (
          <div className="flex px-10 md:px-24 pb-20 pt-4 animate-in fade-in slide-in-from-top-2">
            <div className="w-1/4 border-r border-gray-200 pr-10">
              <h2 className="text-4xl font-bold text-black">{openMenu}</h2>
            </div>
            <div className="flex-1 grid grid-cols-2 ml-10 divide-x divide-gray-200">
              <div className="flex flex-col gap-4">
                {MENU_DATA[openMenu]?.col1.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-black text-lg hover:text-[#1649C1] transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </div>
              <div className="pl-10 flex flex-col gap-4">
                {MENU_DATA[openMenu]?.col2.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-black text-lg hover:text-[#1649C1] transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. ORIGINAL FIXED COMPONENTS (Logo and Transparent Nav) */}
      <div
        className={`transition-opacity duration-300 ${isVisible || openMenu ? "opacity-0" : "opacity-100"}`}
      >
        {/* Initial Transparent Nav */}
        <nav className="fixed top-0 left-0 w-full z-[100] flex pointer-events-none p-6 md:p-10">
          <div className="flex-1 flex justify-end items-start gap-8 pointer-events-auto mt-[-2vh] text-[1.25rem] text-white">
            <div className="flex gap-6 items-center text-xl tracking-tight">
              {Object.keys(MENU_DATA).map((label) => (
                <button
                  key={label}
                  onClick={() => setOpenMenu(label)}
                  className="flex items-center gap-1 group"
                >
                  <span className="tracking-wide font-semibold group-hover:underline underline-offset-4">
                    {label}
                  </span>
                  <ChevronDown size={20} />
                </button>
              ))}
            </div>
            <Search
              size={30}
              className="hover:scale-110 transition-transform cursor-pointer"
            />
          </div>
        </nav>
      </div>
    </>
  );
}
