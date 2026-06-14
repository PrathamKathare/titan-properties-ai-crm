import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function TitanParkPage() {
  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-[#F8F5F2]">
      {/* Hero Banner */}
      <section className="relative h-[60vh]">
        <img
          src="/projects/titan-park-bg.jpg"
          alt="Titan Park"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-6xl font-bold">
              Titan Park
            </h1>

            <p className="mt-4 text-xl">
              ZP Road, Keshwapur, Hubballi
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-8 text-4xl font-bold text-[#8B4E34]">
          Project Overview
        </h2>

        <p className="text-lg text-gray-700">
          Titan Park is a premium residential plotted
          development located at ZP Road, Keshwapur,
          Hubballi. Offering clear title properties,
          modern infrastructure and excellent
          connectivity for both homeowners and investors.
        </p>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="mb-8 text-4xl font-bold text-[#8B4E34]">
          Project Highlights
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-lg">
            <h3 className="font-bold text-[#8B4E34]">
              Survey Number
            </h3>

            <p className="mt-2 text-lg">
              43
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-lg">
            <h3 className="font-bold text-[#8B4E34]">
              Starting Price
            </h3>

            <p className="mt-2 text-lg">
              ₹2500 / sq.ft
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-lg">
            <h3 className="font-bold text-[#8B4E34]">
              Plot Sizes
            </h3>

            <p className="mt-2 text-lg">
              30×40, 30×50 & Odd Sizes
            </p>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-8 text-4xl font-bold text-[#8B4E34]">
          Amenities
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-white p-4 shadow">
            ✓ Underground Drainage System
          </div>

          <div className="rounded-lg bg-white p-4 shadow">
            ✓ Underground Electricity Cable
          </div>

          <div className="rounded-lg bg-white p-4 shadow">
            ✓ Solar Powered Street Lights
          </div>

          <div className="rounded-lg bg-white p-4 shadow">
            ✓ Blacktop Roads
          </div>

          <div className="rounded-lg bg-white p-4 shadow">
            ✓ Landscaped Parks & Gardens
          </div>

          <div className="rounded-lg bg-white p-4 shadow">
            ✓ Individual Water Connection
          </div>
        </div>
      </section>

     

      {/* CTA */}
      <section className="mt-10 bg-[#8B4E34] py-20 text-center text-white">
        <h2 className="text-5xl font-bold">
          Schedule a Site Visit
        </h2>

        <p className="mt-4 text-lg">
          Experience Titan Park in person and explore
          available plots.
        </p>

        <a
          href="/contact"
          className="mt-8 inline-block rounded-lg bg-[#D4B06A] px-8 py-4 font-semibold text-black"
        >
          Contact Us
        </a>
      </section>
    </div>
    <Footer />
</>
  );
}