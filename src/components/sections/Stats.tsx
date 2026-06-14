export default function Stats() {
const stats = [
  {
    value: "300+",
    label: "Satisfied Customers",
  },
  {
    value: "5+",
    label: "Years Experience",
  },
  {
    value: "4",
    label: "Total Projects",
  },
  {
    value: "110+",
    label: "Properties Sold",
  },
];

  return (
    <section className="bg-[#111111] py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <h2 className="text-4xl font-bold text-[#D4B06A]">
              {stat.value}
            </h2>

            <p className="mt-2 text-gray-300">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}