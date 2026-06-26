'use client';
import React from 'react'
import Navbar from './Navbar/page'
import { Hero } from './Hero/page'
import CoffeeStyle from './coffeestyle/page'
import BestCoffee from './bestcoffee/page';
import CoffeeBeans from './coffeebeans/page';
import About from './About/page'
import Footer from './footer/page'
const Page = () => {
  return (
    <div>
      <section
        className="min-h-screen bg-cover bg-center relative"
        style={{ backgroundImage: "url('/images/hero.png')" }}
      >

        {/* 🔥 OVERLAY (YAHAN ADD HOGA) */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* CONTENT */}
        <div className="relative z-10">
          <Navbar />
         <section id="home">
  <Hero />
</section>
        </div>

      </section>
      <BestCoffee />
      <section id="menu">
   <CoffeeStyle/>
</section>
     
      <CoffeeBeans/>
     <section id="about">
  <About />
</section>
     <section id="contact">
  <Footer />
</section>
    </div>
  )
}

export default Page