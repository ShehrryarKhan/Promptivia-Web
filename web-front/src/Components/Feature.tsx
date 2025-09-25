import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Featured() {
  return (
    <section className="bg-[#0A043C] text-white py-16 px-6 text-center">
      <h4 className="text-sm uppercase tracking-widest text-cyan-400 font-bold">Before & After</h4>
      <h2 className="text-2xl md:text-3xl font-bold mt-2">
        Featured Digital Transformations
      </h2>
      <p className="mt-2 text-gray-300">
        Our agency reimagines applications, brands, and digital solutions for businesses of all sizes and industries.
      </p>
      <p className="mt-1 text-gray-100 font-semibold">
        Explore our transformation portfolio.
      </p>

      {/* Arrows + Placeholder */}
      <div className="flex justify-center items-center gap-6 mt-10">
        <button className="p-3 bg-white/10 rounded-full hover:bg-white/20">
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="grid grid-cols-2 w-[500px] h-[250px] border-2 border-gray-500">
          <div className="bg-gray-300 flex items-center justify-center">Before</div>
          <div className="bg-gray-400 flex items-center justify-center">After</div>
        </div>

        <button className="p-3 bg-white/10 rounded-full hover:bg-white/20">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <a href="#" className="mt-6 inline-block text-cyan-400 font-semibold hover:underline">
        CLICK HERE TO VIEW MORE
      </a>
    </section>
  );
}
