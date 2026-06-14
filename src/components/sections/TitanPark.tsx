import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
export default function TitanPark() {
  return (
    
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="uppercase tracking-widest text-[#D4B06A]">
            Flagship Project
          </span>

          <h2 className="mt-4 text-5xl font-bold text-[#8B4E34]">
            Titan Park
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
            Prestigious residential layout in Keshwapur,
            Hubballi designed for modern living and
            long-term investment growth.
          </p>
        </div>

        <div className="grid items-center gap-12 md:grid-cols-2">
          <img
            src="/images/layout-plan.jpg"
            alt="Titan Park Layout"
            className="rounded-2xl shadow-xl"
          />

          <div>
            <h3 className="mb-6 text-3xl font-bold text-[#8B4E34]">
              Project Highlights
            </h3>

            <div className="space-y-4 text-lg">
              <p>✓ Prime Location - Keshwapur, Hubballi</p>
              <p>✓ Clear Title Property</p>
              <p>✓ Wide Internal Roads</p>
              <p>✓ Water & Electricity Facility</p>
              <p>✓ Ready For Construction</p>
              <p>✓ High Growth Investment Area</p>
              <p>✓ Limited Premium Plots Available</p>
            </div>

            <Link
                href="/contact"
                className="mt-8 inline-block rounded-lg bg-[#8B4E34] px-8 py-4 text-white hover:bg-[#6d3b28]"
            >
                Schedule Site Visit
            </Link>

          </div>
        </div>
      </div>
    </section>
   
  );
}