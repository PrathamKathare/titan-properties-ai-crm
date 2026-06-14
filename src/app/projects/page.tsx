import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F8F5F2] pt-32">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="text-5xl font-bold text-[#8B4E34]">
            Our Projects
          </h1>

          <p className="mt-4 text-gray-600">
            Explore all Titan Properties developments.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}