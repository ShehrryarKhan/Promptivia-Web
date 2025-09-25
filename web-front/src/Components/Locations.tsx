const locations = [
  {
    id: 1,
    city: "Islamabad",
    country: "Pakistan",
    img: "/Islamabad.jpg", // ✅ keep in /public
    phone: "+92 300 1234567",
  },
  {
    id: 2,
    city: "Karachi",
    country: "Pakistan",
    img: "/Karachi.jpg", // ✅ keep in /public
    phone: "+92 321 7654321",
  },
];

export default function Locations() {
  return (
    <section className="bg-gradient-to-b from-sky-500 to-indigo-700 text-white py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">LOCATIONS</h2>
        <p className="mb-10">
          Headquartered in Islamabad and Karachi, Promptivia partners with clients worldwide to
          deliver tailored digital solutions. Our offices are hubs of innovation, research, and collaboration.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {locations.map((loc) => (
            <div
              key={loc.id}
              className="bg-white/10 rounded-xl overflow-hidden shadow-lg"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={loc.img}
                  alt={loc.city}
                  className="w-full h-48 object-cover"
                />
              </div>

              {/* Title + phone below */}
              <div className="p-4">
                <h3 className="text-lg font-bold">
                  {loc.city.toUpperCase()} {loc.country.toUpperCase()}
                </h3>
                <p className="mt-2 text-white font-extrabold tracking-wide">
                  {loc.phone}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
