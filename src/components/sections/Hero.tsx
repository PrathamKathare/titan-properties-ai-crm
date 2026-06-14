import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section 
    id="home"
    className="relative h-screen">
      <Image
        src="/images/hero.jpg"
        alt="Luxury Property"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="text-center">
          <p className="mb-4 tracking-[6px] text-[#D4B06A] uppercase">
            Luxury Real Estate
          </p>

          <h1 className="mb-6 text-6xl font-bold text-white md:text-8xl">
            Find Your
            <br />
            Dream Property
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-200">
            Premium homes, villas, plots and commercial
            spaces designed for modern living.
          </p>
          
          <Link
  href="/#projects"
  className="inline-block rounded-md bg-[#8B4E34] px-8 py-4 text-white transition hover:bg-[#6d3b28]"
>
  Explore Properties
</Link>
        </div>
      </div>
    </section>
  );
}