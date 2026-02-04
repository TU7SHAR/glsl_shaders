import React from "react";
import { ShoppingBag, Mail, User, MessageCircle } from "lucide-react";
import GridBackground from "../GridBackground/page";

const ResourceLink = ({ label }: { label: string }) => (
  <a
    href="#"
    className="text-[#7f16c1] hover:underline block text-[15px] leading-tight"
  >
    {label}
  </a>
);

const ResourceCard = ({ icon: Icon, title, desc, linkText }: any) => (
  <div className="flex flex-col">
    <Icon size={40} strokeWidth={1} className="mb-6 text-black" />
    <h3 className="text-[20px] font-bold mb-1">{title}</h3>
    <p className="text-[15px] text-gray-700 leading-snug mb-8 pr-4">{desc}</p>
    <a
      href="#"
      className="text-[#7f16c1] font-bold text-[14px] hover:underline mt-auto"
    >
      {linkText}
    </a>
  </div>
);

export default function Resources() {
  return (
    <section className="relative z-[-10] w-[] border-t border-gray-200">
      <GridBackground />
      {/* 1. Header Row */}
      <div className="px-6 md:px-24 py-8 flex justify-between items-baseline border-b border-gray-200">
        <h2 className="text-[32px] font-bold tracking-tight">Resources</h2>
        <a
          href="#"
          className="text-[#7f16c1] text-[14px] font-bold hover:underline"
        >
          All Resources
        </a>
      </div>

      <div className="px-6 md:px-24 py-16">
        {/* 2. Top Text Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          <p className="text-[18px] text-gray-800 leading-relaxed pr-8">
            Explore tools and support for work and study in visual art and
            cultural heritage
          </p>
          <div className="flex flex-col gap-2 border-l border-gray-100 pl-10 md:border-l-0 md:pl-0">
            <ResourceLink label="Art and Research Collections" />
            <ResourceLink label="K–12 Teaching" />
            <ResourceLink label="Research Databases" />
          </div>
          <div className="flex flex-col gap-2 border-l border-gray-100 pl-10 md:border-l-0 md:pl-0">
            <ResourceLink label="Software and APIs" />
            <ResourceLink label="Internships and Grants" />
          </div>
        </div>

        {/* 3. Bottom Icon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-16 border-t border-gray-200">
          <ResourceCard
            icon={ShoppingBag}
            title="Shop"
            desc="Browse art-inspired books, jewelry, and other gifts"
            linkText="See our latest finds"
          />
          <ResourceCard
            icon={Mail}
            title="Stay Connected"
            desc="Keep current about all things Getty"
            linkText="Sign up for e-newsletters"
          />
          <ResourceCard
            icon={User}
            title="Work with Us"
            desc="Find a job or volunteer your time"
            linkText="See all opportunities"
          />
          <ResourceCard
            icon={MessageCircle}
            title="Contact Us"
            desc="Ask questions or give feedback"
            linkText="Get in touch"
          />
        </div>
      </div>
    </section>
  );
}
