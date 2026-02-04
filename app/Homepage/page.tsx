import Navbar from "@/components/Navbar/page";
import Hero from "@/components/Hero/page";
import BlueHero from "@/components/BlueHero/page";
import Getty from "@/components/GettyNav/page";
import WhatWeDo from "@/components/WhatWeDo/page";
import NewsSection from "@/components/NewsSection/page";
import ExploreOurWork from "@/components/ExploreOurWork/page";
import Resources from "@/components/Resources/page";

function page() {
  return (
    <>
      <Navbar />
      <Resources />
      <Getty />
      <BlueHero />
      <Hero />
    </>
  );
}

export default page;
