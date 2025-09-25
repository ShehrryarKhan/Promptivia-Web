export default function WorkSection() {
  return (
    <section className="bg-gradient-to-r from-purple-800 to-indigo-900 text-white py-16 text-center">
      {/* Bigger Bold Heading */}
      <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
        SEE OUR WORK IN A MINUTE
      </h2>

      {/* Wider Showcase Box */}
      <div className="mt-6 bg-gray-700 w-80 md:w-96 h-48 mx-auto rounded-xl shadow-lg"></div>

      {/* Subtext */}
      <p className="mt-6 text-lg max-w-xl mx-auto">
        Quick look at how our team turns ideas into powerful digital products.
      </p>
    </section>
  );
}
