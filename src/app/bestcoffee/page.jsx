'use client';
import Image from "next/image";
export default function BestCoffee() {
  return (
    <>
    <div className="flex  min-h-fit bg-white  flex-col md:flex-row md:gap-5 gap-0 ">
     {/*section1*/}
     <div className="flex flex-col gap-6 p-2 mt-10 ml-10">
        <h1 className="font-playfair md:text-[54px] text-[40px] text-center font-bold  text-[#603809]">Discover the best coffee</h1>
     <p className="text-lg items-start max-w-md">
       Bean Scene is a coffee shop that provides you with quality coffee that helps boost your productivity and helps build your mood. Having a cup of coffee is good, but having a cup of real coffee is greater. There is no doubt that you will enjoy this coffee more than others you have ever tasted.
     </p>
<button
  className="text-black bg-[#F9C06A] p-2 
  rounded-full w-fit font-playfair font-bold text-[18px] block mx-auto md:mx-0"
>
  Learn more
</button>
     </div>
     {/*section2*/}
     <div>
<Image
src='/images/Mask group.png'
width={500}
height={500}
 alt="Coffee Blast"
  
/>
     </div>
    </div>

    <Image
src="/images/coffee_blast.png"
width={300}
height={300}
 alt="Coffee Blast"
  className="-mt-40"
/>
    </>
  );
}