'use client';

import Image from "next/image";

export default function CoffeeMenu() {
  const coffees = [
    {
      id: 1,
      image: "/images/coffee1.png",
      name: "Cappuccino",
      description: "Coffee 50% | Milk 50%",
      price: "$8.50",
    },
    {
      id: 2,
      image: "/images/coffee2.png",
      name: "Chai Latte",
      description: "Coffee 50% | Milk 50%",
      price: "$8.50",
    },
    {
      id: 3,
      image: "/images/coffee3.png",
      name: "Macchiato",
      description: "Coffee 50% | Milk 50%",
      price: "$8.50",
    },
    {
      id: 4,
      image: "/images/coffee4.png",
      name: "Expresso",
      description: "Coffee 50% | Milk 50%",
      price: "$8.50",
    },
  ];

  return (
    <section className="py-16 px-4">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
        {coffees.map((coffee) => (
          <div
            key={coffee.id}
            className="w-[280px] bg-[#FFF9F1] border border-[#F9C06A] rounded-lg overflow-hidden shadow-md
             transition-all duration-300
             hover:scale-105 hover:-translate-y-2"
          >
            <Image
              src={coffee.image}
              alt={coffee.name}
              width={280}
              height={220}
              className="w-full object-cover"
            />

            <div className="flex flex-col items-center text-center p-5 gap-3">
              <h2 className="text-[22px] font-playfair font-bold text-[#603809]">
                {coffee.name}
              </h2>

              <p className="text-[#1E1E1E] text-[16px] font-playfair font-[regular]">
                {coffee.description}
              </p>

              <p className="text-[#603809] text-[18px] font-playfair font-bold">
                {coffee.price}
              </p>

              <button className="bg-[#F9C06A] px-6 py-2 rounded-full text-[18px] font-playfair font-bold hover:scale-105 transition duration-300">
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}