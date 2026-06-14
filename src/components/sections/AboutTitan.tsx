export default function AboutTitan() {
  return (
    <section
    id="about"
    className="bg-[#F8F5F2] py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-[#D4B06A] uppercase tracking-widest">
              About Titan Properties
            </span>

            <h2 className="mt-4 mb-6 text-5xl font-bold text-[#8B4E34]">
              Building Trust. Creating Futures.
            </h2>

            <p className="mb-4 text-lg text-gray-700">
              Titan Properties is committed to delivering
              premium plotted developments and investment
              opportunities in strategically located areas
              of Hubballi.
            </p>

            <p className="text-gray-600">
              Our flagship project, Titan Park, offers
              modern infrastructure, clear-title properties,
              excellent connectivity, and long-term
              investment potential.
            </p>
          </div>

          <div>
            <img
              src="/images/team.jpg"
              alt="Titan Park Entrance"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}