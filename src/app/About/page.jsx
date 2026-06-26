'use client';
import Image from "next/image";

export default function About() {
  return (
    <section className="py-16 md:py-20 px-4 overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-bold text-[#603809]">
          Our coffee perfection feedback
        </h2>

        <p className="mt-3 text-sm sm:text-base text-gray-500 font-playfair">
          Our customers have amazing things to say about us
        </p>
      </div>

      {/* Testimonial Section */}
      <div className="relative max-w-[980px] mx-auto">

        {/* Left Coffee Splash */}
        <Image
          src="/images/coffee_blast.png"
          alt=""
          width={300}
          height={200}
          className="absolute
          w-24 sm:w-32 md:w-44 lg:w-[300px]
          -left-6 sm:-left-10 lg:-left-32
          bottom-0
          z-10"
        />

        {/* Right Coffee Splash */}
        <Image
          src="/images/coffee_beans.png"
          alt=""
          width={300}
          height={200}
          className="absolute
          w-24 sm:w-32 md:w-44 lg:w-[300px]
          -right-6 sm:-right-10 lg:-right-32
          -top-8 md:-top-12 lg:-top-20
          z-10"
        />

        {/* Left Arrow */}
        <button
          className="
          absolute
          left-0
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-10 h-10
          md:w-16 md:h-16
          bg-[#F9C06A]
          rounded-lg
          md:rounded-xl
          z-20
          cursor-pointer
          text-lg md:text-2xl"
        >
          ←
        </button>

        {/* Right Arrow */}
        <button
          className="
          absolute
          right-0
          top-1/2
          translate-x-1/2
          -translate-y-1/2
          w-10 h-10
          md:w-16 md:h-16
          bg-[#F9C06A]
          rounded-lg
          md:rounded-xl
          z-20
          cursor-pointer
          text-lg md:text-2xl"
        >
          →
        </button>

        {/* Card */}
        <div
          className="
          relative
          bg-[#FFF9F1]
          border
          border-[#F9C06A]
          min-h-[500px]
          md:min-h-[550px]
          px-6
          sm:px-10
          md:px-20
          py-10
          md:py-16"
        >
          {/* Quote */}
          <Image
            src="/images/coma.png"
            alt=""
            width={80}
            height={80}
            className="
            absolute
            top-4
            left-4
            md:top-8
            md:left-8
            w-12
            md:w-20
            h-auto"
          />

          <p
            className="
            mt-10
            md:mt-12
            text-center
            text-[#707070]
            leading-7
            md:leading-10
            font-playfair
            font-semibold
            text-sm
            sm:text-base
            md:text-[19px]"
          >
            Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's
            standard dummy text ever since the 1500s, when an unknown
            printer took a galley of type and scrambled it to make a
            type specimen book. It has survived not only five centuries,
            but also the leap into electronic typesetting, remaining
            essentially unchanged.
          </p>

          <h3
            className="
            text-center
            text-2xl
            md:text-[32px]
            font-playfair
            font-bold
            text-[#603809]
            mt-8
            md:mt-10"
          >
            Jonny Thomas
          </h3>

          <p
            className="
            text-center
            text-gray-500
            text-base
            md:text-[20px]
            font-playfair"
          >
            Project Manager
          </p>
        </div>

        {/* Profile Image */}
        <div className="absolute left-1/2 md:bottom-20 bottom-10 translate-y-1/2 -translate-x-1/2">
          <Image
            src="/images/person.png"
            alt=""
            width={100}
            height={100}
            className="rounded-lg w-20 md:w-[100px] h-auto"
          />
        </div>
      </div>
    </section>
  );
}