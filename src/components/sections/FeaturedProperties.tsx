import { MapPin } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Titan Park",
    location: "ZP Road, Keshwapur, Hubballi",
    status: "Now Selling",
    image: "/projects/titan-park.jpg",
    description:
      "Survey No. 43 • Starting from ₹2500/sq.ft • 30×40, 30×50 & Odd Size Plots",
  },
  {
    id: 2,
    title: "Titan Estate",
    location: "ZP Road, Keshwapur, Hubballi",
    status: "Now Selling",
    image: "/projects/titan-estate.jpg",
    description:
      "Survey No. 39 • Starting from ₹2500/sq.ft • Installment Facility Available",
  },
  {
    id: 3,
    title: "Titan Om Vaishnavi",
    location: "Opp Kannada School, Kusugal",
    status: "Sold Out",
    image: "/projects/om-vaishnavi.jpg",
    description:
      "45 Plots Successfully Delivered",
  },
  {
    id: 4,
    title: "Commercial Project",
    location: "Opp BVB College, Vidya Nagar, Hubballi",
    status: "Upcoming",
    image: "/projects/commercial-project.jpg",
    description:
      "60,000 sq.ft Commercial Development",
  },
  {
    id: 5,
    title: "Keshwapur Layout",
    location: "Keshwapur, Hubballi",
    status: "Coming Soon",
    image: "/projects/coming-soon.jpg",
    description:
      "Launching within the next 3 months",
  },
];

export default function FeaturedProperties() {
  return (
    <section
  id="projects"
  className="bg-[#F8F5F2] py-24"
>
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="uppercase tracking-widest text-[#D4B06A]">
            Our Projects
          </span>

          <h2 className="mt-4 text-5xl font-bold text-[#8B4E34]">
            Titan Projects Portfolio
          </h2>

          <p className="mx-auto mt-6 mb-12 max-w-3xl text-gray-600">
            From successful plotted developments to upcoming
            commercial landmarks, Titan Properties continues
            to create investment opportunities across Hubballi.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${
                    project.status === "Now Selling"
                      ? "bg-green-100 text-green-700"
                      : project.status === "Upcoming"
                      ? "bg-blue-100 text-blue-700"
                      : project.status === "Coming Soon"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {project.status}
                </span>

                <h3 className="mt-4 text-2xl font-bold text-[#8B4E34]">
                  {project.title}
                </h3>

                <div className="mt-2 flex items-center gap-2 text-gray-500">
                  <MapPin size={18} />
                  {project.location}
                </div>

                <p className="mt-4 text-gray-600">
                  {project.description}
                </p>

               <Link
                    href={
                            project.title === "Titan Park"
                            ? "/projects/titan-park"
                            : "#"
                        }
                >
                    <button className="mt-6 w-full rounded-md bg-[#8B4E34] py-3 text-white hover:bg-[#6d3b28]">
                         View Project
                    </button>
                </Link>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}