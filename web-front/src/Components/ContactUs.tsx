export default function ContactUs() {
  return (
    <section className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-800 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center md:divide-x md:divide-gray-500">
        
        {/* LEFT SIDE */}
        <div className="pr-8">
          <h2 className="text-3xl md:text-4xl font-extrabold leading-snug">
            TAKE THE SMART ROUTE TO <br />
            <span className="text-cyan-400">Digital Innovation with Promptivia</span>
          </h2>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="pl-8">
          <h3 className="text-xl font-semibold mb-6">Start A Conversation With Us</h3>
          <form className="space-y-6">
            {/* Name */}
            <div className="flex items-center border-b border-gray-400 pb-2">
              <span className="mr-3 text-cyan-400">👤</span>
              <input
                type="text"
                placeholder="Name*"
                className="w-full bg-transparent outline-none placeholder-gray-300"
                required
              />
            </div>

            {/* Email */}
            <div className="flex items-center border-b border-gray-400 pb-2">
              <span className="mr-3 text-cyan-400">✉️</span>
              <input
                type="email"
                placeholder="Email*"
                className="w-full bg-transparent outline-none placeholder-gray-300"
                required
              />
            </div>

            {/* Phone */}
            <div className="flex items-center border-b border-gray-400 pb-2">
              <span className="mr-3 text-cyan-400">📞</span>
              <input
                type="text"
                placeholder="Phone*"
                className="w-full bg-transparent outline-none placeholder-gray-300"
                required
              />
            </div>

            {/* Message */}
            <div className="flex items-center border-b border-gray-400 pb-2">
              <span className="mr-3 text-cyan-400">💬</span>
              <textarea
                rows={2}
                placeholder="Message*"
                className="w-full bg-transparent outline-none placeholder-gray-300"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-gradient-to-r from-sky-400 to-indigo-600 text-white font-bold px-6 py-3 rounded-md shadow-md hover:opacity-90 transition"
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
