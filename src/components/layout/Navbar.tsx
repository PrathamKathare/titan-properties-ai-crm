import Image from "next/image";
import Link from "next/link";
import AdminNav from "./AdminNav";
export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <Image
            src="/logo.png"
            alt="Titan Properties"
            width={50}
            height={50}
          />

          <h1 className="text-lg font-bold text-white">
            TITAN PROPERTIES
          </h1>
        </Link>

        <div className="hidden items-center gap-8 text-white md:flex">
          
          <Link
            href="/#home"
            className="transition hover:text-[#D4B06A]"
          >
            Home
          </Link>

          <Link
            href="/#projects"
            className="transition hover:text-[#D4B06A]"
          >
            Projects
          </Link>

          <Link
            href="/#about"
            className="transition hover:text-[#D4B06A]"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="transition hover:text-[#D4B06A]"
          >
            Contact
          </Link>

          <AdminNav />

        </div>
      </div>
    </nav>
  );
}