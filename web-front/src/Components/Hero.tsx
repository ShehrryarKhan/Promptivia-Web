export default function Hero() {
  return (
    <section className="relative bg-[#220044] text-white min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-700/20 via-transparent to-blue-600/20"></div>
      {/* Subtle Glow Effect */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600 opacity-30 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-600 opacity-30 blur-3xl rounded-full"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-center md:text-left">
        <h2 className="text-sm uppercase mb-3 tracking-[0.3em] text-blue-400">
          AI-Powered Web & Software Solutions
        </h2>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Transforming <br className="hidden md:block" />{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            Ideas into Reality
          </span>
        </h1>

        <p className="text-lg md:text-xl mb-10 text-gray-300 max-w-2xl">
          Application Development, Branding & AI Services crafted for startups,
          enterprises, and global innovators 
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
          <button className="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-3 rounded-lg text-lg font-medium shadow-lg hover:scale-105 hover:from-blue-700 hover:to-blue-900 transition transform">
            Request a Quote
          </button>
          <button className="bg-gradient-to-r from-purple-600 to-purple-800 px-8 py-3 rounded-lg text-lg font-medium shadow-lg hover:scale-105 hover:from-purple-700 hover:to-purple-900 transition transform">
            Get a Project
          </button>
        </div>
      </div>
    </section>
  );
}
