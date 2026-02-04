import Image from "next/image";

function page() {
  return (
    <div>
      <section className="relative h-screen w-full">
        <Image
          src="/bg.pg.jpg" // Path to your image in the public folder
          alt="Getty Museum Gallery"
          fill // Makes image cover the container
          priority // Loads this image first (critical for LCP)
          className="object-cover brightness-75" // Dims the image for text readability
        />

        {/* 3. Hero Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end ">
          <div className="max-w-4xl self-end text-left bg-[rgba(0,0,0,0.4)] p-12">
            <h2 className="text-white text-3xl md:text-4xl font-extrabold  tracking-tight">
              Inspiring human connections and mutual understanding through art
            </h2>
          </div>
        </div>
      </section>
    </div>
  );
}

export default page;
