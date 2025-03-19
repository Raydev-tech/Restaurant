import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <footer className="w-full border-t bg-white py-12" data-aos="fade-up">
      <div className="container grid grid-cols-2 gap-8 px-4 md:grid-cols-4 md:px-6">
        <div>
          <h3 className="text-lg font-semibold">Taste</h3>
          <p className="mt-2 text-sm text-zinc-500">
            Experience the finest flavors crafted with passion.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Our Services</h3>
          <ul className="mt-2 space-y-2 text-sm text-zinc-500">
            <li>Dining</li>
            <li>Takeaway</li>
            <li>Delivery</li>
            <li>Catering</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Our Company</h3>
          <ul className="mt-2 space-y-2 text-sm text-zinc-500">
            <li>About</li>
            <li>Careers</li>
            <li>News</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Address</h3>
          <p className="mt-2 text-sm text-zinc-500">
            123 Culinary Street
            <br />
            Foodie District
            <br />
            Gourmet City, GC 12345
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
