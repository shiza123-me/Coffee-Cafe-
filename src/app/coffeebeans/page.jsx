'use client';
import Image from "next/image";

export default function CoffeeBeans() {
const features = [
    {
    id: 1,
    image:"/images/image1.png",
      title: "Supreme Beans",
      description: "Beans that provide great taste",
    },
    {
        id: 2,
    image:"/images/image2.png",
      title: "High Quality",
      description: "We provide the highest quality",
    },
    {
        id: 3,
   image:"/images/image3.png",
      title: "Extraordinary",
      description: "Coffee like you have never tasted",
    },
    {
        id: 4,
        image:"/images/image4.png",
      title: "Affordable Price",
      description: "Our coffee prices are easy to afford",
    },
  ];

  return (
 
    <>
    {/*Text Section*/}
    <div className="relative py-10">

      {/* Center Text */}
      <div className="text-center">
        <h1 className="font-playfair text-[40px] md:text-[54px] font-bold text-[#603809]">
          Why are we different?
        </h1>

        <p className="font-playfair text-[20px] text-[#707070] mt-3">
          We don’t just make your coffee, we make your day!
        </p>
      </div>

      {/* Right Side Image */}
      <Image
        src="/images/coffee_beans.png"
        alt="Coffee Beans"
        width={300}
        height={200}
        className="hidden md:block absolute right-0 top-0"
      />

    </div>

    {/*emogi section*/}
 <div className="py-4 px-4">
     <div className=" px-4">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

    {features.map((feature) => (
      <div
        key={feature.id}
        className="bg-[#FFF9F1] border border-[#F9C06A] p-6 rounded-lg text-center
                   transition-all duration-300
                   hover:scale-105 hover:-translate-y-2 hover:shadow-xl"
      >
        <div className="flex justify-center mb-4">
          <Image
            src={feature.image}
            alt={feature.title}
            width={80}
            height={80}
          />
        </div>

        <h3 className="text-[#603809] text-[28px] font-playfair font-bold mb-2">
          {feature.title}
        </h3>

        <p className="text-[#707070] text-[18px] font-playfair font-[regular]">
          {feature.description}
        </p>
      </div>
    ))}

  </div>
</div>
    </div>
{/*section3*/}
 <div className="text-center">

        <p className="font-playfair text-[18px] text-[#707070] mt-3">
         Great ideas start with great coffee, Lets help you achieve that
Get started today.
        </p>
         <h1 className="font-playfair text-[32px] md:text-[48px] font-bold text-[#603809]">
         Get Start today
        </h1>
        <button className="font-bold text-[16px] font-palyfair bg-[#F9C06A] p-2 rounded-full">Join Now</button>
      </div>
<Image
  src="/images/image5.png"
  alt="image"
  width={1200}
  height={600}
  unoptimized
  className="w-full h-auto mt-6"
/>

    </>
  );
}