const amenities = [
  "Underground Drainage System",
  "Underground Electricity Cable",
  "Solar Powered Street Lights",
  "Storm Water Drains",
  "Blacktop Roads",
  "Avenue Trees",
  "Children's Play Area",
  "Landscaped Parks & Gardens",
  "Individual Plot Water Connection",
];

export default function Amenities() {
  return (
    <section className="bg-[#F8F5F2] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="uppercase tracking-widest text-[#D4B06A]">
            Amenities
          </span>

          <h2 className="mt-4 text-5xl font-bold text-[#8B4E34]">
            Modern Infrastructure
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-gray-600">
            Thoughtfully planned amenities designed to
            provide comfort, convenience and long-term value.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {amenities.map((item) => (
            <div
              key={item}
              className="rounded-xl border border-[#D4B06A]/20 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-3 text-2xl">✓</div>

              <h3 className="font-semibold text-[#8B4E34]">
                {item}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}