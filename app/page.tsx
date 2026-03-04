'use client';
import { useEffect,useState } from "react";
import {Menu, X } from "lucide-react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="w-full overflow-x-hidden">

      {/* HERO */}
      <section className="relative h-screen w-full">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Navbar */}
       <nav
  className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 md:px-12 py-6 flex items-center justify-between
    ${scrolled ? "bg-white shadow-md" : "bg-transparent"}
  `}
>
  {/* Logo */}
  <h1
    className={`font-playfair text-2xl ${
      scrolled ? "text-black" : "text-white"
    }`}
  >
    La Maison
  </h1>

  {/* Desktop Menu */}
  <div
    className={`hidden md:flex items-center gap-10 text-sm tracking-widest ${
      scrolled ? "text-black" : "text-white"
    }`}
  >
    <a href="#about">ABOUT</a>
    <a href="#menu">MENU</a>
    <a href="#reservation">RESERVATION</a>

    <a
      href="#reservation"
      className={`px-6 py-2 border transition duration-300
        ${
          scrolled
            ? "bg-amber-600 text-white border-amber-600"
            : "border-white text-white"
        }
      `}
    >
      BOOK NOW
    </a>
  </div>

  {/* Mobile Hamburger */}
  <button
    className="md:hidden z-50"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    {menuOpen ? (
      <X size={28} className={scrolled ? "text-black" : "text-white"} />
    ) : (
      <Menu size={28} className={scrolled ? "text-black" : "text-white"} />
    )}
  </button>
</nav>
{/* Mobile Menu */}
{menuOpen && (
  <div className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 text-lg tracking-widest md:hidden transition-all duration-300">

    <a href="#about" onClick={() => setMenuOpen(false)}>
      ABOUT
    </a>

    <a href="#menu" onClick={() => setMenuOpen(false)}>
      MENU
    </a>

    <a href="#reservation" onClick={() => setMenuOpen(false)}>
      RESERVATION
    </a>

    <a
      href="#reservation"
      onClick={() => setMenuOpen(false)}
      className="bg-amber-600 text-white px-8 py-3"
    >
      BOOK NOW
    </a>
  </div>
)}

        {/* Hero Content */}
        <div className="relative z-20 flex h-full flex-col items-center justify-center text-center text-white px-6">
          <p className="tracking-[0.4em] text-sm text-amber-400">
            FINE DINING EXPERIENCE
          </p>

          <h1 className="font-playfair text-6xl md:text-8xl mt-6">
            La Maison
          </h1>

          <p className="mt-6 max-w-2xl text-neutral-200">
            Where culinary artistry meets timeless elegance. Experience the finest
            seasonal ingredients crafted into unforgettable moments.
          </p>

          <div className="mt-10 flex gap-6">
  <a
    href="#reservation"
    className="bg-amber-600 px-8 py-4 text-white tracking-widest hover:bg-amber-700 transition inline-block"
  >
    RESERVE A TABLE
  </a>

  <a
    href="#menu"
    className="border border-white px-8 py-4 tracking-widest hover:bg-white hover:text-black transition inline-block"
  >
    VIEW MENU
  </a>
</div>
        </div>
      </section>

 {/* STORY SECTION */}
<section id="about" className="px-8 md:px-20 py-32 bg-[#f8f6f2]">
  <div className="grid md:grid-cols-2 gap-20 items-center">

    {/* LEFT IMAGE COLLAGE */}
    <div className="relative">
      {/* Main Image */}
      <img
        src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        className="w-full h-96 object-cover"
      />

      {/* Small Overlapping Image */}
      <img
        src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        className="absolute -bottom-16 -right-10 w-56 h-56 object-cover shadow-xl border-8 border-[#f8f6f2]"
      />
    </div>

    {/* RIGHT CONTENT */}
    <div>
      <p className="text-amber-600 tracking-[0.3em] text-sm">
        OUR STORY
      </p>

      <h2 className="font-playfair text-5xl md:text-6xl mt-6 leading-tight">
        A Legacy of <span className="italic">Culinary Excellence</span>
      </h2>

      {/* Decorative Line */}
      <div className="w-16 h-0.5 bg-amber-600 mt-6 mb-8"></div>

      <p className="text-neutral-500 leading-relaxed max-w-xl">
        Founded in 1987, La Maison began as a dream shared between Chef
        Laurent Dubois and his wife Marie. What started as a small bistro
        in the heart of the city has blossomed into one of the most
        celebrated dining destinations in the country.
      </p>

      <p className="text-neutral-500 leading-relaxed mt-6 max-w-xl">
        Our philosophy remains unchanged: source the finest local and
        seasonal ingredients, honor traditional techniques while embracing
        innovation, and create an atmosphere where every guest feels like
        family.
      </p>

      {/* Stats */}
      <div className="flex gap-20 mt-12">
        <div>
          <h3 className="text-4xl text-amber-600 font-light">35+</h3>
          <p className="text-xs tracking-[0.3em] text-neutral-500 mt-2">
            YEARS OF EXCELLENCE
          </p>
        </div>

        <div>
          <h3 className="text-4xl text-amber-600 font-light">3</h3>
          <p className="text-xs tracking-[0.3em] text-neutral-500 mt-2">
            MICHELIN STARS
          </p>
        </div>
      </div>
    </div>

  </div>
</section>

      {/* MENU */}
      <section id="menu" className="bg-neutral-100 py-28 px-8 md:px-20">
        <div className="text-center">
          <p className="text-amber-600 tracking-[0.3em] text-sm">
            CULINARY ARTISTRY
          </p>
          <h2 className="font-playfair text-4xl mt-4">
            Our <span className="italic">Menu</span>
          </h2>
          <p className="mt-4 text-neutral-500 max-w-xl mx-auto">
            A carefully curated selection of dishes that celebrate the finest
            seasonal ingredients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-16 mt-16">
          {["Starters", "Mains", "Desserts"].map((category) => (
            <div key={category}>
              <h3 className="text-xl text-amber-600 mb-6">{category}</h3>
              <ul className="space-y-6 text-sm">
                <li className="flex justify-between">
                  <span>Signature Dish</span>
                  <span>$38</span>
                </li>
                <li className="flex justify-between">
                  <span>Seasonal Creation</span>
                  <span>$32</span>
                </li>
                <li className="flex justify-between">
                  <span>Chef Special</span>
                  <span>$24</span>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* RESERVATION */}
      <section id="reservation" className="relative py-32">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="relative z-20 text-center text-white px-6">
          <p className="text-amber-500 tracking-[0.3em] text-sm">
            BOOK YOUR EXPERIENCE
          </p>

          <h2 className="font-playfair text-4xl md:text-6xl mt-6">
            Reserve Your <span className="italic">Table</span>
          </h2>

          <p className="mt-6 text-neutral-300">
            Join us for an unforgettable dining experience.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-14 max-w-4xl mx-auto">
            <div className="border border-white/30 p-6">
              <h4 className="text-amber-400 mb-2">HOURS</h4>
              <p>Tue - Sun</p>
              <p>6PM - 11PM</p>
            </div>

            <div className="border border-white/30 p-6">
              <h4 className="text-amber-400 mb-2">LOCATION</h4>
              <p>123 Gourmet Lane</p>
              <p>New York, NY</p>
            </div>

            <div className="border border-white/30 p-6">
              <h4 className="text-amber-400 mb-2">CONTACT</h4>
              <p>+1 (212) 555-0123</p>
              <p>info@lamaison.com</p>
            </div>
          </div>

         <div className="mt-12 flex justify-center gap-6">
  <a
    href="#"
    className="bg-amber-600 px-8 py-4 hover:bg-amber-700 transition inline-block"
  >
    CALL TO RESERVE
  </a>

  <a
    href="#"
    className="border border-white px-8 py-4 hover:bg-white hover:text-black transition inline-block"
  >
    ONLINE BOOKING
  </a>
</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2c1d13] text-white px-8 md:px-20 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-playfair text-2xl mb-4">La Maison</h3>
            <p className="text-neutral-300">
              A culinary journey where tradition meets innovation.
            </p>
          </div>

          <div>
            <h4 className="mb-4">Hours</h4>
            <p>Tuesday - Sunday</p>
            <p>6PM - 11PM</p>
          </div>

          <div>
            <h4 className="mb-4">Contact</h4>
            <p>123 Gourmet Lane</p>
            <p>New York, NY</p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/20 pt-6 text-sm text-neutral-400 text-center">
          © 2024 La Maison. All rights reserved.
        </div>
      </footer>

    </main>
  );
}