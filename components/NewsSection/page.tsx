import Image from "next/image";
import Link from "next/link";

const NewsSection = () => {
  const articles = [
    {
      type: "Press Release",
      title:
        "Getty Villa Stages Delphi, a New Musical Comedy of Love and Prophecy",
      description: "The performances will take place February 13, 14, and 15",
      date: "Feb 3, 2026",
      image: "/delphi.jpg", // Replace with your actual image paths
      imageAlt: "Delphi title card with smoke background",
    },
    {
      type: "Article",
      title: "For the Record",
      description:
        "By fostering collaboration between art conservation and archival science—two historically distinct fields—practitioners can better protect cultural heritage",
      date: "Jan 28, 2026",
      image: "/3M.jpg",
      imageAlt: "Shelves of archival boxes",
    },
    {
      type: "Article",
      title: "Seeing the Light",
      description: "White in art is never just a blank slate",
      date: "Jan 27, 2026",
      image: "/drawing.jpg",
      imageAlt: "Classical winter landscape painting",
    },
  ];

  return (
    <section className="relative z-30 mx-auto px-6 md:px-12 py-20  font-sans text-[#1a1a1a]">
      {/* Header Section */}
      <div className="border-t border-black pt-4">
        <div className="flex justify-between  border-b border-gray-200 pb-10 mb-10">
          <h2 className="text-4xl font-bold tracking-tight">News & Stories</h2>
          <Link
            href="#"
            className="text-blue-700 hover:underline text-lg font-medium"
          >
            All News & Stories
          </Link>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <div
              key={index}
              className="flex flex-col group cursor-pointer border-r border-gray-200 pr-8 last:border-0"
            >
              {/* Image Container */}
              <div className="aspect-16/10 overflow-hidden mb-4 bg-gray-100">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col">
                <div className="mb-10">
                  <span className="text-2xl text-gray-600 mb-1">
                    {article.type}
                  </span>
                  <h3 className="text-3xl font-bold leading-tight mb-2 group-hover:underline transition-duration-300">
                    {article.title}
                  </h3>
                  <p className="text- leading-relaxed text-gray-700 mb-6 flex-1">
                    {article.description}
                  </p>
                </div>
                <span className="text-xs font-bold text-black uppercase tracking-wider">
                  {article.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
