'use client';
import CoffeeMenu from "../coffeecard/page";
export default function CoffeeStyle() {
    return (
       <>
        <div>
            <h1 className="font-playfair md:text-[54px] text-[40px] text-center font-bold  text-[#603809]">
                Enjoy a new blend of coffee style
            </h1>
            <p className="font-playfair font-[regular] text-[20px] text-[#707070] text-center">Explore all flavours of coffee with us. There is always a new cup worth experiencing</p>
        </div>
        <CoffeeMenu/>
       </>
    );
}