import {
  ShieldCheck,
  Building2,
  MapPinned,
  Users,
} from "lucide-react";

export default function WhyTitan() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Trusted Transactions",
      description:
        "Transparent and secure property dealings.",
    },
    {
      icon: Building2,
      title: "Premium Properties",
      description:
        "Curated homes and commercial spaces.",
    },
    {
      icon: MapPinned,
      title: "Prime Locations",
      description:
        "Properties in the most sought-after areas.",
    },
    {
      icon: Users,
      title: "Dedicated Support",
      description:
        "Professional guidance at every step.",
    },
  ];

  return (
    <section className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-5xl font-bold">
          Why Choose Titan
        </h2>

        <p className="mb-16 text-center text-gray-400">
          Excellence, trust and luxury in every property.
        </p>

        <div className="grid gap-8 md:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-white/10 p-8 text-center"
              >
                <Icon
                  size={40}
                  className="mx-auto mb-4 text-[#D4B06A]"
                />

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-gray-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}