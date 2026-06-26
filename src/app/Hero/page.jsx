export const Hero = () => {
  return (
   <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-16">
    <div className="text-white max-w-xl pl-16 pt-10">
      
      <p className="font-playfair text-[22px]">
        We have got your morning covered with
      </p>

      <h1 className="font-clicker text-[80px]">
        Coffee
      </h1>

      <p className="font-playfair text-[20px] leading-relaxed">
        It is best to start your day with a cup of coffee. Discover the best flavours coffee you will ever have. We provide the best for our customers.
      </p>

      <button className="w-[134px] h-[48px] bg-[#F9C06A] rounded-full mb-20 md:mb-0 mt-5 text-[#1E1E1E] font-bold hover:cursor-pointer">
        Order Now
      </button>

    </div>
    </section>
  )
}