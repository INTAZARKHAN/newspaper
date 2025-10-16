"use client";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-black text-white py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
        <h1 className="text-2xl font-bold">DAWN NEWS</h1>
        <ul className="flex space-x-6 text-sm font-semibold">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/pakistan">Pakistan</Link></li>
          <li><Link href="/world">World</Link></li>
          <li><Link href="/business">Business</Link></li>
          <li><Link href="/sports">Sports</Link></li>
          <li><Link href="/opinion">Opinion</Link></li>
          <li><Link href="/lifestyle">Lifestyle</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
