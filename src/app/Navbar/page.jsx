'use client';
import About from '../About/page';
import Link from 'next/link';

import { useState } from "react";

export default function Navbar() {

  const [open, setOpen] = useState(false);

  return (
    <nav className="relative flex items-center justify-between p-4 text-white">

      {/* LEFT / LOGO */}
      <h1 className="font-clicker text-[35px]">
        Bean Scene
      </h1>

      {/* DESKTOP MENU */}
      <ul className="hidden md:flex gap-6 font-playfair text-[14px]">
        <li> <Link href="#home">Home</Link></li>
        <li> <Link href="#menu">Menu</Link></li>
        <li>  <Link href="#about">About</Link></li>
        <li> <Link href="#contact">Contact</Link></li>
      </ul>

      {/* RIGHT BUTTONS (DESKTOP) */}
      <div className="hidden md:flex gap-4">
        <button>Sign In</button>
        <button className="w-[100px] h-[40px] bg-[#F9C06A] rounded-full">
          Sign Up
        </button>
      </div>

      {/* MOBILE HAMBURGER */}
      <button
        className="md:hidden text-2xl"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {/* MOBILE MENU DROPDOWN */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-black/90 p-6 flex flex-col gap-4 md:hidden">
          
          <ul className="flex flex-col gap-4">
            <li>Home</li>
            <li>Menu</li>
            <li>About</li>
            <li>Contact</li>
          </ul>

          <button>Sign In</button>
          <button className="bg-[#F9C06A] rounded-full py-2">
            Sign Up
          </button>

        </div>
      )}

    </nav>
  );
}