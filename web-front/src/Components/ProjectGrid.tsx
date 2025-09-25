import { StarIcon, CubeIcon, CpuChipIcon, PencilSquareIcon } from "@heroicons/react/24/solid";

export default function ProjectsGrid() {
  return (
    <section className="bg-[#0f0030] text-white px-6 py-16">
      {/* Headings */}
      <div className="text-center mb-12">
        <h3 className="text-lg md:text-xl text-sky-400 font-medium mb-2">
          Our Work
        </h3>
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          Innovative Digital Projects
        </h1>
        <p className="text-white text-sm md:text-base mb-10">
          Custom Applications, Branding & AI Solutions
        </p>

        {/* Icon row */}
        <div className="flex flex-col md:flex-row justify-center gap-8 mb-12">
          {/* Featured */}
          <div className="group flex flex-col items-center cursor-pointer transition px-4 py-3 rounded-md hover:bg-white">
            <StarIcon className="w-6 h-6 text-white mb-2 transition group-hover:text-sky-500" />
            <span className="text-sm md:text-base font-semibold transition group-hover:text-sky-500">
              Featured
            </span>
          </div>

          {/* Application */}
          <div className="group flex flex-col items-center cursor-pointer transition px-4 py-3 rounded-md hover:bg-white">
            <CubeIcon className="w-6 h-6 text-white mb-2 transition group-hover:text-sky-500" />
            <span className="text-sm md:text-base font-semibold transition group-hover:text-sky-500">
              Application
            </span>
          </div>

          {/* AI Solution */}
          <div className="group flex flex-col items-center cursor-pointer transition px-4 py-3 rounded-md hover:bg-white">
            <CpuChipIcon className="w-6 h-6 text-white mb-2 transition group-hover:text-sky-500" />
            <span className="text-sm md:text-base font-semibold transition group-hover:text-sky-500">
              AI Solution
            </span>
          </div>

          {/* Branding & Design */}
          <div className="group flex flex-col items-center cursor-pointer transition px-4 py-3 rounded-md hover:bg-white">
            <PencilSquareIcon className="w-6 h-6 text-white mb-2 transition group-hover:text-sky-500" />
            <span className="text-sm md:text-base font-semibold transition group-hover:text-sky-500">
              Branding & Design
            </span>
          </div>
        </div>
      </div>

      {/* Blank White Divs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="bg-white h-48 rounded-lg shadow-lg"
          ></div>
        ))}
      </div>
    </section>
  );
}
