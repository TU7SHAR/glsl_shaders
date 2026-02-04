import React from "react";
import Image from "next/image";
import Link from "next/link";

const ActivityCard = ({
  src,
  title,
  description,
  links,
}: {
  src: string;
  title: string;
  description: string;
  links: { label: string; href: string }[];
}) => (
  <div className="flex flex-col border-r-2 border-gray-200 last:border-0 pr-2 md:pr-4">
    <div className="relative aspect-[4/3] mb-6 overflow-hidden">
      <Image src={src} alt={title} fill className="object-cover" />
    </div>
    <div className="mb-10">
      <h3 className="text-3xl font-bold tracking-tight mb-2">{title}</h3>
      <p className="text-lg font-semibold leading-relaxed text-gray-700 mb-6 pr-4">
        {description}
      </p>
    </div>
    <div className="flex flex-col gap-1">
      {links.map((link, idx) => (
        <Link
          key={idx}
          href={link.href}
          className="text-[#7f16c1] text-xl font-medium hover:underline w-fit"
        >
          {link.label}
        </Link>
      ))}
    </div>
  </div>
);

export default function WhatWeDo() {
  return (
    <section className="relative z-20 bg-white px-6 md:px-20 py-20 border-t border-gray-200">
      <div className="border-t border-black ">
        <h2 className="text-[42px] font-bold tracking-tight mb-18 ">
          What We Do
        </h2>

        <div className="border-t-2 border-gray-100 pt-4 ">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ActivityCard
              src="/locations.jpg"
              title="Our Locations"
              description="Enjoy the art, architecture, and gardens of our two unique sites."
              links={[
                { label: "Visit the Getty Villa Museum", href: "#" },
                { label: "Visit the Getty Center", href: "#" },
              ]}
            />
            <ActivityCard
              src="/archives.jpg"
              title="Art & Archives"
              description="Our art and research collections span ancient to modern times."
              links={[{ label: "Learn about art", href: "#" }]}
            />
            <ActivityCard
              src="/conservations.jpg"
              title="Research & Conservation"
              description="We conduct and support research and conservation of visual art and cultural heritage in Los Angeles and throughout the world."
              links={[
                { label: "Explore our work", href: "#" },
                { label: "Find funding", href: "#" },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
