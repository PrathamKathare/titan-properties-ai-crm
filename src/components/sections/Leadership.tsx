const directors = [
  {
    name: "Janeshwar Belamkar",
    role: "Managing Director",
    image: "/directors/janeshwar.jpeg",
  },
  {
    name: "Vinay Kumar Bheemayya",
    role: "Managing Director",
    image: "/directors/vinay.jpeg",
  },
  {
    name: "Shrikant Baddi",
    role: "Managing Director",
    image: "/directors/shrikant.jpeg",
  },
  {
    name: "Shankar Kathare",
    role: "Managing Director",
    image: "/directors/shankar.jpeg",
  },
];

export default function Leadership() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-5xl font-bold text-[#8B4E34]">
          Leadership Team
        </h2>

        <p className="mb-16 text-center text-gray-600">
          Meet the visionaries behind Titan Properties.
        </p>

        <div className="grid gap-8 md:grid-cols-4">
          {directors.map((director) => (
            <div
              key={director.name}
              className="overflow-hidden rounded-xl border border-[#D4B06A]/30 bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={director.image}
                alt={director.name}
                className="h-96 w-full object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold">
                  {director.name}
                </h3>

                <p className="text-[#8B4E34]">
                  {director.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}