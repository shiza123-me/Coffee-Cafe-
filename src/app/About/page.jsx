'use client';
import React from 'react'
import Image from 'next/image';
export default function About(){
return(
    <div className="py-20">
  {/* Heading */}
  <div className="text-center mb-10">
    <h2 className="text-5xl font-playfair font-bold text-[#603809]">
      Our coffee perfection feedback
    </h2>

    <p className="mt-3 text-gray-500 font-playfair ">
      Our customers have amazing things to say about us
    </p>
  </div>

  {/* Testimonial Section */}
  <div className="relative w-[980px] mx-auto">

    {/* Left Coffee Splash */}
    <Image
      src="/images/coffee_blast.png"
      alt=""
      width={300}
      height={200}
      className="absolute -left-35 bottom-0 z-10"
    />

    {/* Right Coffee Splash */}
    <Image
      src="/images/coffee_beans.png"
      alt=""
      width={300}
      height={200}
      className="absolute -right-35 -top-20 z-10"
    />

    {/* Left Arrow */}
    <button className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#F9C06A] rounded-xl z-20">
      ←
    </button>

    {/* Right Arrow */}
    <button className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#F9C06A] rounded-xl z-20">
      →
    </button>

    {/* Card */}
    <div className="relative bg-[#FFF9F1] border border-[#F9C06A] min-h-[550px] px-20 py-16">

      {/* Quote Image */}
      <Image
        src="/images/coma.png"
        alt=""
        width={80}
        height={80}
        className="absolute top-8 left-8"
      />

      <p className="text-center text-[#707070] leading-10 font-playfair font-semibold text-[19px] mt-12">
       Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset.....
      </p>

      <h3 className="text-center text-[32px]  font-playfair font-bold text-[#603809] mt-10">
        Jonny Thomas
      </h3>

      <p className="text-center text-gray-500 text-[20px]  font-playfair">
        Project Manager
      </p>
    </div>

    {/* Profile Image */}
    <div className="absolute left-1/2 -bottom-0 -translate-x-1/2">
      <Image
        src="/images/person.png"
        alt=""
        width={100}
        height={100}
        className="rounded-lg"
      />
    </div>

  </div>
</div>
)
}
    