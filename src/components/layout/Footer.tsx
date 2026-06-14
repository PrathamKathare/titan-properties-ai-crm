export default function Footer() {
  return (
    <footer className="bg-black py-16 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-2xl font-bold text-[#D4B06A]">
              Titan Properties
            </h3>

            <p className="text-gray-400">
              Luxury homes, villas, plots and commercial
              spaces crafted for modern living.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">
              Quick Links
            </h4>

            <ul className="space-y-2 text-gray-400">
              <li>Home</li>
              <li>Properties</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">
              Services
            </h4>

            <ul className="space-y-2 text-gray-400">
              <li>Property Sales</li>
              <li>Property Consultation</li>
              <li>Site Visits</li>
              <li>Investment Guidance</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">
              Contact
            </h4>

            <ul className="space-y-2 text-gray-400">
              <li>#123 4th Floor Sattelite Complex Koppikar Road Hubballi - 23</li>
              <li>+91 906-004-0007</li>
              <li>info@titanpropertiesindia.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-gray-500">
          © 2026 Titan Properties. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}